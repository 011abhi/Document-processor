import React, { useState, useEffect } from 'react'

export function ReviewQueuePage({ addToast, setPendingCountExternal }) {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'invoice_apple_june.pdf',
      status: 'pending_review',
      confidence: 0.78,
      document_type: 'Invoice',
      upload_date: '2026-08-05T14:30:00Z',
      ocr_text_preview: `INVOICE #INV-2024-001\nApple Inc., Infinite Loop, Cupertino\nDate: June 28, 2026\nDue Date: 12/07/2026\nTotal Amount: $4,946.70 GBP\nPayment Terms: Net 30`,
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
      name: 'contract_microsoft_cloud.pdf',
      status: 'pending_review',
      confidence: 0.65,
      document_type: 'Contract',
      upload_date: '2026-08-06T09:15:00Z',
      ocr_text_preview: `CLOUD SERVICES AGREEMENT\nMicrosoft Ltd & Partner Organization\nContract Value: $12,500.00 USD\nEffective Date: 01/08/2026\nTerms: Net 60 Renewal`,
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
      name: 'receipt_aws_hosting.pdf',
      status: 'pending_review',
      confidence: 0.45,
      document_type: 'Receipt',
      upload_date: '2026-08-06T11:45:00Z',
      ocr_text_preview: `AWS WEB SERVICES RECEIPT\nAmazon Web Services Inc.\nStatement ID: INV-2024-003\nAmount: $89,999.00 USD\nDue Date: 15/07/2026`,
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

  const [selectedId, setSelectedId] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [docTypeFilter, setDocTypeFilter] = useState('All')
  const [sortBy, setSortBy] = useState('confidence_desc')

  // Update pending count state upward for Navbar badge
  useEffect(() => {
    if (setPendingCountExternal) {
      setPendingCountExternal(documents.length)
    }
  }, [documents, setPendingCountExternal])

  // Active selected document object
  const selectedDoc = documents.find(d => d.id === selectedId) || documents[0] || null

  // Keyboard Shortcuts: `A` for Approve, `R` for Reject
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger keyboard shortcuts if user is typing in search input or input fields
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (!selectedDoc) return

      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault()
        handleApprove(selectedDoc)
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        handleReject(selectedDoc)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDoc, documents])

  const handleApprove = (doc) => {
    if (!doc) return
    const remaining = documents.filter(d => d.id !== doc.id)
    setDocuments(remaining)
    if (remaining.length > 0) {
      setSelectedId(remaining[0].id)
    } else {
      setSelectedId(null)
    }
    if (addToast) addToast(`Approved document '${doc.name}'`, 'success')
  }

  const handleReject = (doc) => {
    if (!doc) return
    const remaining = documents.filter(d => d.id !== doc.id)
    setDocuments(remaining)
    if (remaining.length > 0) {
      setSelectedId(remaining[0].id)
    } else {
      setSelectedId(null)
    }
    if (addToast) addToast(`Rejected document '${doc.name}'`, 'error')
  }

  const getConfidenceBadge = (score) => {
    if (score >= 0.85) return { label: 'High', class: 'badge-success' }
    if (score >= 0.60) return { label: 'Medium', class: 'badge-warning' }
    return { label: 'Low', class: 'badge-danger' }
  }

  // Filter & Sort Logic
  const filteredDocs = documents
    .filter(doc => {
      const matchSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.extracted.vendor_name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchType = docTypeFilter === 'All' || doc.document_type === docTypeFilter
      return matchSearch && matchType
    })
    .sort((a, b) => {
      if (sortBy === 'confidence_desc') return b.confidence - a.confidence
      if (sortBy === 'confidence_asc') return a.confidence - b.confidence
      if (sortBy === 'date_desc') return new Date(b.upload_date) - new Date(a.upload_date)
      return 0
    })

  return (
    <div style={s.page} className="animate-fade-in">
      <div style={s.container}>
        {/* Header */}
        <div style={s.headerRow}>
          <div>
            <div style={s.titleFlex}>
              <h1 style={s.title}>Human Review Queue</h1>
              <span className="badge badge-warning" style={{ fontSize: 13 }}>
                {documents.length} Pending
              </span>
            </div>
            <p style={s.subtitle}>Verify and validate low-confidence AI extractions. Use keyboard shortcuts: <kbd style={s.kbd}>A</kbd> Approve • <kbd style={s.kbd}>R</kbd> Reject</p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div style={s.filterRow} className="glass-card">
          <div style={s.searchBox}>
            <span style={s.searchIcon}>🔍</span>
            <input 
              type="text" 
              placeholder="Search by filename or vendor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={s.searchInput}
            />
          </div>

          <div style={s.filterControls}>
            <select 
              value={docTypeFilter} 
              onChange={(e) => setDocTypeFilter(e.target.value)}
              style={s.select}
            >
              <option value="All">All Types</option>
              <option value="Invoice">Invoices</option>
              <option value="Contract">Contracts</option>
              <option value="Receipt">Receipts</option>
            </select>

            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={s.select}
            >
              <option value="confidence_desc">Sort: Confidence (High → Low)</option>
              <option value="confidence_asc">Sort: Confidence (Low → High)</option>
              <option value="date_desc">Sort: Upload Date (Newest)</option>
            </select>
          </div>
        </div>

        {/* Layout Grid: Left List + Right Detail */}
        {documents.length > 0 ? (
          <div style={s.layoutGrid}>
            {/* Left Queue Document List */}
            <div style={s.queueSidebar} className="glass-card">
              <div style={s.queueHeader}>
                <span style={s.qhText}>Queue Items ({filteredDocs.length})</span>
              </div>
              
              <div style={s.docList}>
                {filteredDocs.map(doc => {
                  const badge = getConfidenceBadge(doc.confidence)
                  const isSelected = selectedDoc?.id === doc.id

                  return (
                    <div 
                      key={doc.id}
                      style={{
                        ...s.docItem,
                        borderColor: isSelected ? 'var(--accent-primary)' : 'transparent',
                        background: isSelected ? 'var(--accent-light)' : 'transparent'
                      }}
                      onClick={() => setSelectedId(doc.id)}
                    >
                      <div style={s.docItemHeader}>
                        <span style={s.docName}>{doc.name}</span>
                        <span className={`badge ${badge.class}`}>
                          {badge.label} ({Math.round(doc.confidence * 100)}%)
                        </span>
                      </div>
                      <div style={s.docMeta}>
                        <span style={s.docVendor}>{doc.extracted.vendor_name}</span>
                        <span style={s.docType}>{doc.document_type}</span>
                      </div>
                    </div>
                  )
                })}

                {filteredDocs.length === 0 && (
                  <div style={s.noFilterMatch}>
                    No documents match search criteria.
                  </div>
                )}
              </div>
            </div>

            {/* Right Detailed Document Panel */}
            <div style={s.mainDetail} className="glass-card">
              {selectedDoc ? (
                <div style={s.detailBody}>
                  {/* Selected Header */}
                  <div style={s.detailHeader}>
                    <div>
                      <div style={s.docTypeTag}>{selectedDoc.document_type}</div>
                      <h2 style={s.detailTitle}>{selectedDoc.name}</h2>
                      <div style={s.detailVendor}>Vendor: <strong>{selectedDoc.extracted.vendor_name}</strong></div>
                    </div>

                    <div style={s.actionBtns}>
                      <button 
                        style={s.rejectBtn} 
                        onClick={() => handleReject(selectedDoc)}
                        title="Shortcut: Press 'R'"
                      >
                        ✕ Reject (R)
                      </button>
                      <button 
                        style={s.approveBtn} 
                        onClick={() => handleApprove(selectedDoc)}
                        title="Shortcut: Press 'A'"
                      >
                        ✓ Approve (A)
                      </button>
                    </div>
                  </div>

                  {/* OCR Text Preview */}
                  <div style={s.ocrContainer}>
                    <div style={s.ocrTitle}>OCR Text Preview</div>
                    <pre style={s.ocrContent}>{selectedDoc.ocr_text_preview}</pre>
                  </div>

                  {/* Extracted Fields Table / Grid */}
                  <div>
                    <h3 style={s.fieldsTitle}>Extracted Fields Verification</h3>
                    <div style={s.fieldsGrid}>
                      {Object.entries(selectedDoc.extracted).map(([key, val]) => (
                        <div key={key} style={s.fieldCard}>
                          <label style={s.fieldLabel}>{key.replace(/_/g, ' ')}</label>
                          <input 
                            type="text" 
                            defaultValue={val}
                            onChange={(e) => {
                              selectedDoc.extracted[key] = e.target.value
                            }}
                            style={s.fieldInput}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={s.placeholderSelect}>
                  Select a document from the queue on the left.
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Empty Queue State */
          <div style={s.emptyQueueCard} className="glass-card">
            <div style={s.emptyIcon}>🎉</div>
            <h2 style={s.emptyTitle}>Queue Clear! No Documents Pending</h2>
            <p style={s.emptySub}>All ingested documents have been processed and validated. Great job!</p>
          </div>
        )}
      </div>
    </div>
  )
}

const s = {
  page: {
    padding: '32px 24px',
    minHeight: 'calc(100vh - 64px)'
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  titleFlex: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  title: {
    fontSize: '26px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  subtitle: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  kbd: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '4px',
    padding: '1px 6px',
    fontSize: '11px',
    fontWeight: '700',
    fontFamily: 'var(--font-mono)'
  },
  filterRow: {
    padding: '14px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '8px 14px',
    flex: '1',
    minWidth: '240px'
  },
  searchIcon: {
    fontSize: '14px'
  },
  searchInput: {
    border: 'none',
    background: 'transparent',
    color: 'var(--text-primary)',
    fontSize: '13px',
    outline: 'none',
    width: '100%'
  },
  filterControls: {
    display: 'flex',
    gap: '10px'
  },
  select: {
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-main)',
    color: 'var(--text-primary)',
    fontSize: '12px',
    fontWeight: '600',
    outline: 'none',
    cursor: 'pointer'
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '340px 1fr',
    gap: '20px'
  },
  queueSidebar: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    maxHeight: 'calc(100vh - 240px)',
    overflowY: 'auto'
  },
  queueHeader: {
    paddingBottom: '12px',
    marginBottom: '12px',
    borderBottom: '1px solid var(--border-color)'
  },
  qhText: {
    fontSize: '12px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase'
  },
  docList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  docItem: {
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  docItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px'
  },
  docName: {
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '170px'
  },
  docMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '11px',
    color: 'var(--text-muted)'
  },
  docVendor: {
    fontWeight: '500'
  },
  docType: {
    textTransform: 'uppercase',
    fontWeight: '600'
  },
  noFilterMatch: {
    padding: '24px',
    textAlign: 'center',
    fontSize: '12px',
    color: 'var(--text-muted)'
  },
  mainDetail: {
    padding: '28px'
  },
  detailBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  detailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '20px',
    flexWrap: 'wrap',
    gap: '12px'
  },
  docTypeTag: {
    fontSize: '11px',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '4px'
  },
  detailTitle: {
    fontSize: '22px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  detailVendor: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  actionBtns: {
    display: 'flex',
    gap: '12px'
  },
  rejectBtn: {
    background: 'var(--danger-bg)',
    color: 'var(--danger-text)',
    border: '1px solid var(--danger-border)',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer'
  },
  approveBtn: {
    background: 'var(--success-bg)',
    color: 'var(--success-text)',
    border: '1px solid var(--success-border)',
    padding: '10px 24px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer'
  },
  ocrContainer: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    padding: '14px'
  },
  ocrTitle: {
    fontSize: '11px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '6px'
  },
  ocrContent: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-secondary)',
    margin: 0,
    whiteSpace: 'pre-wrap'
  },
  fieldsTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '14px'
  },
  fieldsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px'
  },
  fieldCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  fieldLabel: {
    fontSize: '10px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase'
  },
  fieldInput: {
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-main)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: '600',
    outline: 'none'
  },
  placeholderSelect: {
    padding: '60px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '14px'
  },
  emptyQueueCard: {
    padding: '80px 24px',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '40px auto'
  },
  emptyIcon: {
    fontSize: '56px',
    marginBottom: '16px'
  },
  emptyTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  emptySub: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '6px'
  }
}
