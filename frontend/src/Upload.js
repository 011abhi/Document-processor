import { useState } from 'react'

function Upload() {
    const [file, setFile] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)
    const [dragOver, setDragOver] = useState(false)

    const handleFileSelect = (selectedFile) => {
        setFile(selectedFile)
        setResult(null)
        setError(null)
    }

    const handleUpload = async () => {
        if (!file) return

        setUploading(true)
        setError(null)

        const formData = new FormData()
        formData.append('file', file)

        try {
            const response = await fetch('http://127.0.0.1:8000/upload', {
                method: 'POST',
                body: formData
            })
            const data = await response.json()

            if (!response.ok) {
                setError(data.detail || 'Upload failed')
            } else {
                setResult(data)
            }
        } catch (err) {
            setError('Could not connect to API. Make sure the server is running.')
        } finally {
            setUploading(false)
        }
    }

    const getConfidenceColor = (score) => {
        if (score >= 0.85) return '#27500A'
        if (score >= 0.60) return '#633806'
        return '#791F1F'
    }

    const getConfidenceBg = (score) => {
        if (score >= 0.85) return '#EAF3DE'
        if (score >= 0.60) return '#FAEEDA'
        return '#FCEBEB'
    }

    const getRoutingColor = (decision) => {
        if (decision === 'auto_approve') return { bg: '#EAF3DE', text: '#27500A' }
        if (decision === 'fast_review') return { bg: '#FAEEDA', text: '#633806' }
        return { bg: '#FCEBEB', text: '#791F1F' }
    }

    return (
        <div style={s.page}>
            <div style={s.header}>
                <div style={s.title}>Upload Document</div>
                <div style={s.sub}>Upload a PDF or image to extract structured data</div>
            </div>

            {/* Drop zone */}
            <div
                style={{
                    ...s.dropzone,
                    borderColor: dragOver ? '#378ADD' : file ? '#639922' : 'rgba(0,0,0,0.15)',
                    background: dragOver ? '#E6F1FB' : file ? '#EAF3DE' : '#fff'
                }}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                    e.preventDefault()
                    setDragOver(false)
                    const dropped = e.dataTransfer.files[0]
                    if (dropped) handleFileSelect(dropped)
                }}
                onClick={() => document.getElementById('file-input').click()}
            >
                <input
                    id="file-input"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.tiff"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileSelect(e.target.files[0])}
                />

                {file ? (
                    <div>
                        <div style={s.fileIcon}>📄</div>
                        <div style={s.fileName}>{file.name}</div>
                        <div style={s.fileSize}>
                            {(file.size / 1024).toFixed(1)} KB
                        </div>
                    </div>
                ) : (
                    <div>
                        <div style={s.fileIcon}>⬆️</div>
                        <div style={s.dropText}>
                            Drop a file here or click to browse
                        </div>
                        <div style={s.dropSub}>
                            Supported: PDF, JPEG, PNG, TIFF
                        </div>
                    </div>
                )}
            </div>

            {/* Upload button */}
            {file && (
                <button
                    style={{
                        ...s.uploadBtn,
                        opacity: uploading ? 0.6 : 1
                    }}
                    onClick={handleUpload}
                    disabled={uploading}
                >
                    {uploading ? 'Processing...' : 'Extract Data'}
                </button>
            )}

            {/* Error */}
            {error && (
                <div style={s.errorBox}>
                    {error}
                </div>
            )}

            {/* Results */}
            {result && (
                <div style={s.results}>
                    <div style={s.resultsHeader}>
                        <div style={s.resultsTitle}>Extraction Results</div>
                        <div style={s.badges}>
                            <span style={{
                                ...s.badge,
                                background: getConfidenceBg(result.confidence),
                                color: getConfidenceColor(result.confidence)
                            }}>
                                Confidence: {Math.round(result.confidence * 100)}%
                            </span>
                            <span style={{
                                ...s.badge,
                                background: getRoutingColor(result.routing_decision).bg,
                                color: getRoutingColor(result.routing_decision).text
                            }}>
                                {result.routing_decision?.replace(/_/g, ' ')}
                            </span>
                            <span style={{ ...s.badge, background: '#E6F1FB', color: '#0C447C' }}>
                                {result.document_type}
                            </span>
                        </div>
                    </div>

                    {result.error ? (
                        <div style={s.errorBox}>{result.error}</div>
                    ) : (
                        <div>
                            {result.ocr_text_preview && (
                                <div style={s.ocrPreview}>
                                    <div style={s.ocrLabel}>OCR text preview</div>
                                    <div style={s.ocrText}>{result.ocr_text_preview}...</div>
                                </div>
                            )}

                            <div style={s.fieldsGrid}>
                                {Object.entries(result.extracted_fields || {}).map(([key, value]) => {
                                    if (value === null || value === undefined) return null
                                    if (typeof value === 'object') return null
                                    return (
                                        <div key={key} style={s.fieldCard}>
                                            <div style={s.fieldLabel}>
                                                {key.replace(/_/g, ' ')}
                                            </div>
                                            <div style={s.fieldValue}>
                                                {String(value)}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

const s = {
    page: { padding: 24, fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif', background: '#f8f7f4', minHeight: '100vh' },
    header: { marginBottom: 24 },
    title: { fontSize: 22, fontWeight: 500, color: '#1a1a18', marginBottom: 4 },
    sub: { fontSize: 13, color: '#888' },
    dropzone: { border: '1.5px dashed', borderRadius: 12, padding: '48px 24px', textAlign: 'center', cursor: 'pointer', marginBottom: 16, transition: 'all 0.15s' },
    fileIcon: { fontSize: 36, marginBottom: 8 },
    fileName: { fontSize: 14, fontWeight: 500, color: '#1a1a18', marginBottom: 4 },
    fileSize: { fontSize: 12, color: '#888' },
    dropText: { fontSize: 14, fontWeight: 500, color: '#1a1a18', marginBottom: 4 },
    dropSub: { fontSize: 12, color: '#888' },
    uploadBtn: { width: '100%', padding: '12px', background: '#378ADD', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer', marginBottom: 16 },
    errorBox: { background: '#FCEBEB', color: '#791F1F', padding: '12px 16px', borderRadius: 8, fontSize: 13, marginBottom: 16 },
    results: { background: '#fff', border: '0.5px solid rgba(0,0,0,0.1)', borderRadius: 12, padding: '16px 20px' },
    resultsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 12, borderBottom: '0.5px solid rgba(0,0,0,0.1)' },
    resultsTitle: { fontSize: 15, fontWeight: 500, color: '#1a1a18' },
    badges: { display: 'flex', gap: 6, flexWrap: 'wrap' },
    badge: { fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 20 },
    ocrPreview: { background: '#f8f7f4', borderRadius: 8, padding: '10px 12px', marginBottom: 16 },
    ocrLabel: { fontSize: 11, fontWeight: 500, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 },
    ocrText: { fontSize: 12, color: '#5f5e5a', fontFamily: 'monospace', lineHeight: 1.6 },
    fieldsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 },
    fieldCard: { background: '#f8f7f4', borderRadius: 8, padding: '10px 12px' },
    fieldLabel: { fontSize: 10, fontWeight: 500, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 },
    fieldValue: { fontSize: 13, fontWeight: 500, color: '#1a1a18' }
}

export default Upload