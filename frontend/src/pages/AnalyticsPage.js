import React, { useState } from 'react'

export function AnalyticsPage({ addToast }) {
  const [dateFilter, setDateFilter] = useState('7d')

  // Data generator based on date filter selection
  const getAnalyticsData = () => {
    if (dateFilter === '30d') {
      return {
        autoApprovalRate: 76.2,
        processedToday: 1420,
        pendingReview: 8,
        avgConfidence: 92.1,
        avgProcessingTimeSec: 1.45,
        daily: [
          { label: 'Week 1', processed: 320, auto_approved: 245 },
          { label: 'Week 2', processed: 360, auto_approved: 275 },
          { label: 'Week 3', processed: 370, auto_approved: 282 },
          { label: 'Week 4', labelSub: 'Current', processed: 370, auto_approved: 280 }
        ],
        pieData: { auto: 76.2, human: 23.8 },
        topFailingFields: [
          { field: 'due_date', failureRate: 14, count: 48 },
          { field: 'tax_amount', failureRate: 9, count: 32 },
          { field: 'payment_terms', failureRate: 6, count: 21 },
          { field: 'vendor_vat_id', failureRate: 4, count: 15 },
          { field: 'invoice_number', failureRate: 2, count: 7 }
        ]
      }
    }
    return {
      autoApprovalRate: 73.0,
      processedToday: 47,
      pendingReview: 3,
      avgConfidence: 88.5,
      avgProcessingTimeSec: 1.62,
      daily: [
        { label: 'Jun 24', processed: 38, auto_approved: 27 },
        { label: 'Jun 25', processed: 52, auto_approved: 39 },
        { label: 'Jun 26', processed: 41, auto_approved: 28 },
        { label: 'Jun 27', processed: 63, auto_approved: 48 },
        { label: 'Jun 28', processed: 55, auto_approved: 42 },
        { label: 'Jun 29', processed: 44, auto_approved: 31 },
        { label: 'Jun 30', processed: 47, auto_approved: 34 }
      ],
      pieData: { auto: 73.0, human: 27.0 },
      topFailingFields: [
        { field: 'due_date', failureRate: 12, count: 14 },
        { field: 'tax_amount', failureRate: 8, count: 9 },
        { field: 'payment_terms', failureRate: 5, count: 6 },
        { field: 'line_item_sku', failureRate: 3, count: 4 },
        { field: 'currency_code', failureRate: 1, count: 2 }
      ]
    }
  }

  const data = getAnalyticsData()
  const maxProcessed = Math.max(...data.daily.map(d => d.processed))

  const handleExportCsv = () => {
    const csvRows = [
      ['Metric', 'Value'],
      ['Auto-Approval Rate', `${data.autoApprovalRate}%`],
      ['Processed Today', data.processedToday],
      ['Pending Review', data.pendingReview],
      ['Average Confidence Score', `${data.avgConfidence}%`],
      ['Average Processing Time', `${data.avgProcessingTimeSec}s`],
      [''],
      ['Date', 'Total Processed', 'Auto Approved'],
      ...data.daily.map(d => [d.label, d.processed, d.auto_approved])
    ]

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(',')).join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `analytics_report_${dateFilter}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    if (addToast) addToast('Analytics CSV exported!', 'success')
  }

  return (
    <div style={s.page} className="animate-fade-in">
      <div style={s.container}>
        {/* Header */}
        <div style={s.headerRow}>
          <div>
            <h1 style={s.title}>Detailed System Analytics</h1>
            <p style={s.subtitle}>Deep dive into OCR precision, field failure rates, and pipeline throughput.</p>
          </div>

          <div style={s.actions}>
            <select 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)}
              style={s.dateSelect}
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <button style={s.exportBtn} onClick={handleExportCsv}>
              📥 Export CSV
            </button>
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        <div style={s.kpiGrid}>
          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiLabel}>Auto-Approval Rate</div>
            <div style={{ ...s.kpiValue, color: '#22c55e' }}>{data.autoApprovalRate}%</div>
            <div style={s.kpiSub}>Target: &gt;70%</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiLabel}>Processed Today</div>
            <div style={s.kpiValue}>{data.processedToday}</div>
            <div style={s.kpiSub}>Documents Ingested</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiLabel}>Pending Review</div>
            <div style={{ ...s.kpiValue, color: '#eab308' }}>{data.pendingReview}</div>
            <div style={s.kpiSub}>Queue Depth</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiLabel}>Average Confidence Score</div>
            <div style={{ ...s.kpiValue, color: '#3b82f6' }}>{data.avgConfidence}%</div>
            <div style={s.kpiSub}>OCR / NER Quality</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiLabel}>Average Processing Time</div>
            <div style={{ ...s.kpiValue, color: 'var(--text-primary)' }}>{data.avgProcessingTimeSec}s</div>
            <div style={s.kpiSub}>Target: &lt;2s per doc</div>
          </div>
        </div>

        {/* Charts Row */}
        <div style={s.chartsRow}>
          {/* Bar Chart */}
          <div style={s.barCard} className="glass-card">
            <div style={s.cardHeader}>
              <h3 style={s.cardTitle}>Last 7 Days Processing Volume</h3>
              <div style={s.legendRow}>
                <span style={s.legendItem}><span style={{ ...s.dot, background: 'var(--accent-primary)' }} /> Processed</span>
                <span style={s.legendItem}><span style={{ ...s.dot, background: '#22c55e' }} /> Auto Approved</span>
              </div>
            </div>

            <div style={s.chartArea}>
              {data.daily.map((day, i) => {
                const totalH = (day.processed / maxProcessed) * 160
                const autoH = (day.auto_approved / maxProcessed) * 160
                return (
                  <div key={i} style={s.barGroup}>
                    <div style={s.barsFlex}>
                      <div style={{ ...s.barTotal, height: `${totalH}px` }} title={`Total: ${day.processed}`} />
                      <div style={{ ...s.barAuto, height: `${autoH}px` }} title={`Auto Approved: ${day.auto_approved}`} />
                    </div>
                    <div style={s.barLabel}>{day.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Donut / Pie Chart */}
          <div style={s.pieCard} className="glass-card">
            <h3 style={s.cardTitle}>Approval Distribution</h3>

            <div style={s.donutWrapper}>
              <svg width="160" height="160" viewBox="0 0 42 42" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--border-color)" strokeWidth="4" />
                <circle 
                  cx="21" 
                  cy="21" 
                  r="15.915" 
                  fill="transparent" 
                  stroke="#22c55e" 
                  strokeWidth="4.5"
                  strokeDasharray={`${data.pieData.auto} ${100 - data.pieData.auto}`}
                  strokeDashoffset="25"
                />
                <circle 
                  cx="21" 
                  cy="21" 
                  r="15.915" 
                  fill="transparent" 
                  stroke="#eab308" 
                  strokeWidth="4.5"
                  strokeDasharray={`${data.pieData.human} ${100 - data.pieData.human}`}
                  strokeDashoffset={`${25 - data.pieData.auto}`}
                />
              </svg>
              <div style={s.donutCenter}>
                <div style={s.donutPct}>{data.pieData.auto}%</div>
                <div style={s.donutSub}>Automated</div>
              </div>
            </div>

            <div style={s.pieLegend}>
              <div style={s.legendRowItem}>
                <span style={{ ...s.dot, background: '#22c55e' }} />
                <span>Auto Approved</span>
                <strong style={{ marginLeft: 'auto' }}>{data.pieData.auto}%</strong>
              </div>
              <div style={s.legendRowItem}>
                <span style={{ ...s.dot, background: '#eab308' }} />
                <span>Human Review</span>
                <strong style={{ marginLeft: 'auto' }}>{data.pieData.human}%</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Top Failing Fields */}
        <div style={s.failCard} className="glass-card">
          <h3 style={s.cardTitle}>Top Failing Extraction Fields Breakdown</h3>
          <p style={s.cardSub}>Identify specific schema keys requiring template optimization or extra regex rules.</p>

          <div style={s.failGrid}>
            {data.topFailingFields.map((item, idx) => (
              <div key={idx} style={s.failRow}>
                <div style={s.failMeta}>
                  <code style={s.codeField}>`{item.field}`</code>
                  <span style={s.failPct}>{item.failureRate}% failure rate ({item.count} documents)</span>
                </div>
                <div style={s.track}>
                  <div style={{ ...s.bar, width: `${item.failureRate * 5}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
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
    gap: '24px'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px'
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
  actions: {
    display: 'flex',
    gap: '12px'
  },
  dateSelect: {
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: '600',
    outline: 'none',
    cursor: 'pointer'
  },
  exportBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px'
  },
  kpiCard: {
    padding: '20px'
  },
  kpiLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase'
  },
  kpiValue: {
    fontSize: '30px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginTop: '4px',
    lineHeight: '1.1'
  },
  kpiSub: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    marginTop: '6px'
  },
  chartsRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '20px'
  },
  barCard: {
    padding: '24px'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  cardSub: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '2px',
    marginBottom: '16px'
  },
  legendRow: {
    display: 'flex',
    gap: '16px',
    fontSize: '12px',
    color: 'var(--text-secondary)'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  chartArea: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: '200px',
    paddingTop: '20px',
    borderBottom: '1px solid var(--border-color)'
  },
  barGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    flex: 1
  },
  barsFlex: {
    display: 'flex',
    gap: '4px',
    alignItems: 'flex-end',
    height: '160px'
  },
  barTotal: {
    width: '16px',
    background: 'var(--accent-primary)',
    borderRadius: '4px 4px 0 0'
  },
  barAuto: {
    width: '16px',
    background: '#22c55e',
    borderRadius: '4px 4px 0 0'
  },
  barLabel: {
    fontSize: '11px',
    color: 'var(--text-muted)'
  },
  pieCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  donutWrapper: {
    position: 'relative',
    margin: '20px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  donutCenter: {
    position: 'absolute',
    textAlign: 'center'
  },
  donutPct: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  donutSub: {
    fontSize: '10px',
    color: 'var(--text-muted)'
  },
  pieLegend: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: 'auto'
  },
  legendRowItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: 'var(--text-secondary)'
  },
  failCard: {
    padding: '24px'
  },
  failGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '16px'
  },
  failRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  failMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px'
  },
  codeField: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '600',
    color: 'var(--text-primary)'
  },
  failPct: {
    fontSize: '12px',
    color: 'var(--text-muted)'
  },
  track: {
    height: '8px',
    borderRadius: '4px',
    background: 'var(--bg-main)',
    overflow: 'hidden'
  },
  bar: {
    height: '100%',
    background: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)',
    borderRadius: '4px'
  }
}
