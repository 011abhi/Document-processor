import { useState, useEffect } from 'react'

function Library() {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('all')
    const [search, setSearch] = useState('')

    useEffect(() => {
        fetch('http://127.0.0.1:8000/documents')
            .then(res => res.json())
            .then(data => {
                setDocuments(data)
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [])

    const getStatusColor = (status) => {
        if (status === 'auto_approved') return { bg: '#EAF3DE', text: '#27500A' }
        if (status === 'pending_review') return { bg: '#FAEEDA', text: '#633806' }
        if (status === 'approved') return { bg: '#EAF3DE', text: '#27500A' }
        if (status === 'rejected') return { bg: '#FCEBEB', text: '#791F1F' }
        return { bg: '#f1efe8', text: '#888780' }
    }

    const getTypeColor = (type) => {
        if (type === 'invoice') return { bg: '#E6F1FB', text: '#0C447C' }
        if (type === 'contract') return { bg: '#EEEDFE', text: '#3C3489' }
        if (type === 'receipt') return { bg: '#E1F5EE', text: '#085041' }
        if (type === 'purchase_order') return { bg: '#FAEEDA', text: '#633806' }
        return { bg: '#f1efe8', text: '#888780' }
    }

    const getTypeIcon = (type) => {
        if (type === 'invoice') return '🧾'
        if (type === 'contract') return '📝'
        if (type === 'receipt') return '🧾'
        if (type === 'purchase_order') return '📦'
        return '📄'
    }

    const formatDate = (dateStr) => {
        if (!dateStr) return '—'
        const d = new Date(dateStr)
        return d.toLocaleDateString('en-GB', {
            day: '2-digit', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    }

    const filtered = documents.filter(doc => {
        const matchesFilter = filter === 'all' || doc.document_type === filter || doc.status === filter
        const matchesSearch = doc.filename.toLowerCase().includes(search.toLowerCase())
        return matchesFilter && matchesSearch
    })

    if (loading) {
        return (
            <div style={s.loading}>
                <div style={s.spinner}></div>
                <p style={{ color: '#888', marginTop: 12 }}>Loading documents...</p>
            </div>
        )
    }

    return (
        <div style={s.page}>
            <div style={s.header}>
                <div>
                    <div style={s.title}>Document Library</div>
                    <div style={s.sub}>{documents.length} documents total</div>
                </div>
                <div style={s.stats}>
                    <div style={s.statPill}>
                        <span style={{ color: '#27500A', fontWeight: 500 }}>
                            {documents.filter(d => d.status === 'auto_approved' || d.status === 'approved').length}
                        </span>
                        <span style={{ color: '#888', fontSize: 11 }}> approved</span>
                    </div>
                    <div style={s.statPill}>
                        <span style={{ color: '#633806', fontWeight: 500 }}>
                            {documents.filter(d => d.status === 'pending_review').length}
                        </span>
                        <span style={{ color: '#888', fontSize: 11 }}> pending</span>
                    </div>
                    <div style={s.statPill}>
                        <span style={{ color: '#791F1F', fontWeight: 500 }}>
                            {documents.filter(d => d.status === 'rejected').length}
                        </span>
                        <span style={{ color: '#888', fontSize: 11 }}> rejected</span>
                    </div>
                </div>
            </div>

            {/* Search and filter */}
            <div style={s.toolbar}>
                <input
                    style={s.search}
                    placeholder="Search documents..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <div style={s.filters}>
                    {['all', 'invoice', 'contract', 'receipt', 'purchase_order', 'pending_review', 'approved'].map(f => (
                        <button
                            key={f}
                            style={{
                                ...s.filterBtn,
                                background: filter === f ? '#E6F1FB' : 'transparent',
                                color: filter === f ? '#0C447C' : '#888',
                                borderColor: filter === f ? '#378ADD' : 'rgba(0,0,0,0.15)',
                                fontWeight: filter === f ? 500 : 400
                            }}
                            onClick={() => setFilter(f)}
                        >
                            {f.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Document list */}
            {filtered.length === 0 ? (
                <div style={s.empty}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>📂</div>
                    <div style={{ fontSize: 14, color: '#888' }}>
                        {documents.length === 0
                            ? 'No documents yet — upload one to get started'
                            : 'No documents match your search'}
                    </div>
                </div>
            ) : (
                <div style={s.list}>
                    {filtered.map(doc => {
                        const statusColor = getStatusColor(doc.status)
                        const typeColor = getTypeColor(doc.document_type)
                        return (
                            <div key={doc.id} style={s.docRow}>
                                <div style={s.docIcon}>{getTypeIcon(doc.document_type)}</div>
                                <div style={s.docInfo}>
                                    <div style={s.docName}>{doc.filename}</div>
                                    <div style={s.docMeta}>
                                        <span style={{ ...s.badge, background: typeColor.bg, color: typeColor.text }}>
                                            {doc.document_type || 'unknown'}
                                        </span>
                                        <span style={{ ...s.badge, background: statusColor.bg, color: statusColor.text }}>
                                            {doc.status?.replace(/_/g, ' ')}
                                        </span>
                                        <span style={s.docDate}>{formatDate(doc.uploaded_at)}</span>
                                    </div>
                                    {doc.ocr_text_preview && (
                                        <div style={s.preview}>
                                            {doc.ocr_text_preview.substring(0, 100)}...
                                        </div>
                                    )}
                                </div>
                                <div style={s.docId}>#{doc.id}</div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

const s = {
    page: {
        padding: 24,
        fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
        background: '#f8f7f4',
        minHeight: '100vh'
    },
    loading: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '60vh'
    },
    spinner: {
        width: 32,
        height: 32,
        border: '3px solid #f1efe8',
        borderTop: '3px solid #378ADD',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20
    },
    title: { fontSize: 22, fontWeight: 500, color: '#1a1a18', marginBottom: 3 },
    sub: { fontSize: 13, color: '#888' },
    stats: { display: 'flex', gap: 8 },
    statPill: {
        background: '#fff',
        border: '0.5px solid rgba(0,0,0,0.1)',
        borderRadius: 20,
        padding: '4px 12px',
        fontSize: 13
    },
    toolbar: {
        display: 'flex',
        gap: 12,
        marginBottom: 16,
        flexWrap: 'wrap',
        alignItems: 'center'
    },
    search: {
        padding: '8px 12px',
        borderRadius: 8,
        border: '0.5px solid rgba(0,0,0,0.15)',
        fontSize: 13,
        width: 220,
        background: '#fff',
        outline: 'none'
    },
    filters: { display: 'flex', gap: 4, flexWrap: 'wrap' },
    filterBtn: {
        padding: '5px 12px',
        borderRadius: 20,
        border: '0.5px solid',
        fontSize: 11,
        cursor: 'pointer',
        textTransform: 'capitalize'
    },
    empty: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '40vh'
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
    },
    docRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        background: '#fff',
        border: '0.5px solid rgba(0,0,0,0.1)',
        borderRadius: 10,
        padding: '12px 16px',
        transition: 'border-color 0.1s'
    },
    docIcon: { fontSize: 24, flexShrink: 0, marginTop: 2 },
    docInfo: { flex: 1 },
    docName: { fontSize: 13, fontWeight: 500, color: '#1a1a18', marginBottom: 5 },
    docMeta: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' },
    badge: {
        fontSize: 10,
        fontWeight: 500,
        padding: '2px 8px',
        borderRadius: 10
    },
    docDate: { fontSize: 11, color: '#888' },
    preview: {
        fontSize: 11,
        color: '#888',
        marginTop: 5,
        fontFamily: 'monospace',
        lineHeight: 1.5
    },
    docId: { fontSize: 10, color: '#ccc', flexShrink: 0, marginTop: 4 }
}

export default Library