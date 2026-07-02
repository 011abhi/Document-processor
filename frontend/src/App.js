import { useState, useEffect } from 'react'
import Analytics from './Analytics'
import './App.css'

function App() {
  const [documents, setDocuments] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState('review')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/review/queue')
      .then(res => res.json())
      .then(data => {
        setDocuments(data)
        setLoading(false)
      })
      .catch(() => {
        setDocuments([
          {
            id: 1,
            name: 'invoice_apple_june.pdf',
            status: 'pending_review',
            confidence: 0.92,
            document_type: 'invoice',
            extracted: {
              vendor_name: 'Apple Inc',
              invoice_number: 'INV-2024-001',
              total_amount: 4946.70,
              currency: 'GBP',
              due_date: '12/07/2026',
              payment_terms: 'Net 30'
            }
          },
          {
            id: 2,
            name: 'contract_microsoft.pdf',
            status: 'pending_review',
            confidence: 0.65,
            document_type: 'contract',
            extracted: {
              vendor_name: 'Microsoft Ltd',
              invoice_number: 'INV-2024-002',
              total_amount: 12500.00,
              currency: 'USD',
              due_date: '01/08/2026',
              payment_terms: 'Net 60'
            }
          },
          {
            id: 3,
            name: 'invoice_amazon.pdf',
            status: 'pending_review',
            confidence: 0.45,
            document_type: 'invoice',
            extracted: {
              vendor_name: 'Amazon Web Services',
              invoice_number: 'INV-2024-003',
              total_amount: 89999.00,
              currency: 'USD',
              due_date: '15/07/2026',
              payment_terms: 'Due on receipt'
            }
          }
        ])
        setLoading(false)
      })
  }, [])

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

  const getConfidenceLabel = (score) => {
    if (score >= 0.85) return 'High'
    if (score >= 0.60) return 'Medium'
    return 'Low'
  }

  const handleApprove = (doc) => {
    setDocuments(prev => prev.filter(d => d.id !== doc.id))
    setSelected(null)
    alert(`Approved: ${doc.name}`)
  }

  const handleReject = (doc) => {
    setDocuments(prev => prev.filter(d => d.id !== doc.id))
    setSelected(null)
    alert(`Rejected: ${doc.name}`)
  }

  if (loading) {
    return <div style={styles.loading}><p>Loading documents...</p></div>
  }

  return (
    <div style={styles.wrapper}>

      {/* Top navigation */}
      <div style={styles.topNav}>
        <div style={styles.navBrand}>Document Processor</div>
        <div style={styles.navLinks}>
          <button
            style={{
              ...styles.navBtn,
              ...(currentPage === 'review' ? styles.navBtnActive : {})
            }}
            onClick={() => setCurrentPage('review')}
          >
            Review Queue
          </button>
          <button
            style={{
              ...styles.navBtn,
              ...(currentPage === 'analytics' ? styles.navBtnActive : {})
            }}
            onClick={() => setCurrentPage('analytics')}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Page content */}
      {currentPage === 'analytics' ? (
        <Analytics />
      ) : (
        <div style={styles.layout}>

          {/* Left panel — document queue */}
          <div style={styles.sidebar}>
            <div style={styles.sidebarHeader}>
              <div style={styles.sidebarTitle}>Review Queue</div>
              <div style={styles.sidebarCount}>{documents.length} pending</div>
            </div>

            {documents.map(doc => (
              <div
                key={doc.id}
                style={{
                  ...styles.docItem,
                  background: selected?.id === doc.id ? '#E6F1FB' : '#fff'
                }}
                onClick={() => setSelected(doc)}
              >
                <div style={styles.docName}>{doc.name}</div>
                <div style={styles.docMeta}>
                  <span style={styles.docType}>{doc.document_type}</span>
                  <span style={{
                    ...styles.confidenceBadge,
                    background: getConfidenceBg(doc.confidence),
                    color: getConfidenceColor(doc.confidence)
                  }}>
                    {getConfidenceLabel(doc.confidence)} — {Math.round(doc.confidence * 100)}%
                  </span>
                </div>
              </div>
            ))}

            {documents.length === 0 && (
              <div style={styles.empty}>All documents reviewed</div>
            )}
          </div>

          {/* Right panel — extracted fields */}
          <div style={styles.main}>
            {selected ? (
              <div>
                <div style={styles.mainHeader}>
                  <div>
                    <div style={styles.mainTitle}>{selected.name}</div>
                    <div style={styles.mainSub}>
                      {selected.document_type} — confidence{' '}
                      <strong style={{ color: getConfidenceColor(selected.confidence) }}>
                        {Math.round(selected.confidence * 100)}%
                      </strong>
                    </div>
                  </div>
                  <div style={styles.actions}>
                    <button
                      style={styles.rejectBtn}
                      onClick={() => handleReject(selected)}
                    >
                      Reject
                    </button>
                    <button
                      style={styles.approveBtn}
                      onClick={() => handleApprove(selected)}
                    >
                      Approve
                    </button>
                  </div>
                </div>

                <div style={styles.fieldsGrid}>
                  {Object.entries(selected.extracted).map(([key, value]) => (
                    <div key={key} style={styles.fieldCard}>
                      <div style={styles.fieldLabel}>
                        {key.replace(/_/g, ' ')}
                      </div>
                      <div style={styles.fieldValue}>
                        {value !== null && value !== undefined
                          ? String(value)
                          : <span style={styles.nullValue}>not found</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={styles.placeholder}>
                <div style={styles.placeholderIcon}>📄</div>
                <div style={styles.placeholderText}>
                  Select a document from the queue to review
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
    background: '#f8f7f4'
  },
  topNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 24px',
    background: '#fff',
    borderBottom: '0.5px solid rgba(0,0,0,0.1)',
    flexShrink: 0
  },
  navBrand: {
    fontSize: 14,
    fontWeight: 500,
    color: '#1a1a18'
  },
  navLinks: {
    display: 'flex',
    gap: 4
  },
  navBtn: {
    padding: '6px 14px',
    borderRadius: 20,
    border: '0.5px solid rgba(0,0,0,0.15)',
    background: 'transparent',
    color: '#888',
    fontSize: 12,
    cursor: 'pointer'
  },
  navBtnActive: {
    background: '#E6F1FB',
    color: '#0C447C',
    borderColor: '#378ADD',
    fontWeight: 500
  },
  layout: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontSize: 14,
    color: '#888'
  },
  sidebar: {
    width: 280,
    background: '#fff',
    borderRight: '0.5px solid rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto'
  },
  sidebarHeader: {
    padding: '16px',
    borderBottom: '0.5px solid rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sidebarTitle: { fontSize: 14, fontWeight: 500, color: '#1a1a18' },
  sidebarCount: { fontSize: 11, color: '#888', background: '#f1efe8', padding: '2px 8px', borderRadius: 10 },
  docItem: { padding: '12px 16px', borderBottom: '0.5px solid rgba(0,0,0,0.06)', cursor: 'pointer' },
  docName: { fontSize: 12, fontWeight: 500, color: '#1a1a18', marginBottom: 6 },
  docMeta: { display: 'flex', gap: 6, alignItems: 'center' },
  docType: { fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' },
  confidenceBadge: { fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 10 },
  main: { flex: 1, padding: '24px', overflowY: 'auto' },
  mainHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, paddingBottom: 16, borderBottom: '0.5px solid rgba(0,0,0,0.1)' },
  mainTitle: { fontSize: 18, fontWeight: 500, color: '#1a1a18', marginBottom: 4 },
  mainSub: { fontSize: 12, color: '#888' },
  actions: { display: 'flex', gap: 8 },
  approveBtn: { padding: '8px 16px', background: '#EAF3DE', color: '#27500A', border: '0.5px solid #639922', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  rejectBtn: { padding: '8px 16px', background: '#FCEBEB', color: '#791F1F', border: '0.5px solid #E24B4A', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  fieldsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 },
  fieldCard: { background: '#fff', border: '0.5px solid rgba(0,0,0,0.1)', borderRadius: 8, padding: '12px 14px' },
  fieldLabel: { fontSize: 11, fontWeight: 500, color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 },
  fieldValue: { fontSize: 14, fontWeight: 500, color: '#1a1a18' },
  nullValue: { color: '#ccc', fontWeight: 400, fontStyle: 'italic' },
  placeholder: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12 },
  placeholderIcon: { fontSize: 48 },
  placeholderText: { fontSize: 14, color: '#888' },
  empty: { padding: 16, fontSize: 13, color: '#888', textAlign: 'center' }
}

export default App