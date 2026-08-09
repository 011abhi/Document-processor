import React, { useState } from 'react'

export function DashboardPage({ onNavigate, addToast }) {
  const [dateRange, setDateRange] = useState('7d')

  // Sample data responding to date range selection
  const getMetrics = () => {
    if (dateRange === '30d') {
      return {
        autoApprovalRate: 75.8,
        processedToday: 1240,
        pendingReview: 12,
        avgConfidence: 91.4,
        daily: [
          { date: 'Week 1', total: 280, auto: 210 },
          { date: 'Week 2', total: 310, auto: 235 },
          { date: 'Week 3', total: 325, auto: 248 },
          { date: 'Week 4', total: 325, auto: 247 }
        ],
        approvalRatio: { autoApproved: 75.8, humanReview: 24.2 },
        failingFields: [
          { field: 'due_date', count: 48, rate: '14%' },
          { field: 'tax_amount', count: 32, rate: '9%' },
          { field: 'payment_terms', count: 21, rate: '6%' },
          { field: 'vendor_vat_id', count: 18, rate: '5%' }
        ]
      }
    }
    return {
      autoApprovalRate: 73.0,
      processedToday: 47,
      pendingReview: 3,
      avgConfidence: 88.5,
      daily: [
        { date: 'Jun 24', total: 38, auto: 27 },
        { date: 'Jun 25', total: 52, auto: 39 },
        { date: 'Jun 26', total: 41, auto: 28 },
        { date: 'Jun 27', total: 63, auto: 48 },
        { date: 'Jun 28', total: 55, auto: 42 },
        { date: 'Jun 29', total: 44, auto: 31 },
        { date: 'Jun 30', total: 47, auto: 34 }
      ],
      approvalRatio: { autoApproved: 73.0, humanReview: 27.0 },
      failingFields: [
        { field: 'due_date', count: 14, rate: '12%' },
        { field: 'tax_amount', count: 9, rate: '8%' },
        { field: 'payment_terms', count: 6, rate: '5%' },
        { field: 'line_item_sku', count: 4, rate: '3%' }
      ]
    }
  }

  const data = getMetrics()
  const maxBar = Math.max(...data.daily.map(d => d.total))

  const handleExportCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Total Processed,Auto Approved\n"
      + data.daily.map(e => `${e.date},${e.total},${e.auto}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `documind_dashboard_analytics_${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (addToast) {
      addToast('Dashboard metrics exported successfully as CSV!', 'success')
    }
  }

  return (
    <div style={s.page} className="animate-fade-in">
      <div style={s.container}>
        {/* Welcome Header */}
        <div style={s.headerRow}>
          <div>
            <h1 style={s.title}>Welcome back, Analyst 👋</h1>
            <p style={s.subtitle}>Here is your document extraction overview and system performance.</p>
          </div>
          <div style={s.headerActions}>
            <select 
              style={s.dateSelect}
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="month">This Month</option>
            </select>
            <button style={s.exportBtn} onClick={handleExportCsv}>
              📥 Export CSV
            </button>
          </div>
        </div>

        {/* Quick Route Shortcuts Bar */}
        <div style={s.quickNavRow}>
          <div style={s.quickNavCard} className="glass-card glass-card-hover" onClick={() => onNavigate('upload')}>
            <span style={s.qnIcon}>📤</span>
            <div>
              <div style={s.qnTitle}>Upload Document</div>
              <div style={s.qnSub}>Extract invoice PDF/Images</div>
            </div>
          </div>
          <div style={s.quickNavCard} className="glass-card glass-card-hover" onClick={() => onNavigate('review')}>
            <span style={s.qnIcon}>📋</span>
            <div>
              <div style={s.qnTitle}>Review Queue</div>
              <div style={s.qnSub}>{data.pendingReview} items awaiting review</div>
            </div>
          </div>
          <div style={s.quickNavCard} className="glass-card glass-card-hover" onClick={() => onNavigate('analytics')}>
            <span style={s.qnIcon}>📊</span>
            <div>
              <div style={s.qnTitle}>Analytics</div>
              <div style={s.qnSub}>Field failure analysis</div>
            </div>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div style={s.kpiGrid}>
          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiHeader}>
              <span style={s.kpiLabel}>Auto-Approval Rate</span>
              <span style={{ ...s.kpiTag, color: '#22c55e', background: 'var(--success-bg)' }}>Target 70%+</span>
            </div>
            <div style={{ ...s.kpiValue, color: '#22c55e' }}>{data.autoApprovalRate}%</div>
            <div style={s.kpiSub}>Automated zero-touch routing</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiHeader}>
              <span style={s.kpiLabel}>Processed Today</span>
              <span style={{ ...s.kpiTag, color: '#3b82f6', background: 'var(--accent-light)' }}>Live</span>
            </div>
            <div style={s.kpiValue}>{data.processedToday}</div>
            <div style={s.kpiSub}>Documents ingested into engine</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiHeader}>
              <span style={s.kpiLabel}>Pending Review</span>
              <span style={{ ...s.kpiTag, color: '#eab308', background: 'var(--warning-bg)' }}>Requires Action</span>
            </div>
            <div style={{ ...s.kpiValue, color: data.pendingReview > 0 ? '#eab308' : 'var(--text-primary)' }}>
              {data.pendingReview}
            </div>
            <div style={s.kpiSub}>In Human Review queue</div>
          </div>

          <div style={s.kpiCard} className="glass-card">
            <div style={s.kpiHeader}>
              <span style={s.kpiLabel}>Avg Confidence Score</span>
              <span style={{ ...s.kpiTag, color: '#3b82f6', background: 'var(--info-bg)' }}>High Quality</span>
            </div>
            <div style={{ ...s.kpiValue, color: '#3b82f6' }}>{data.avgConfidence}%</div>
            <div style={s.kpiSub}>Model field accuracy</div>
          </div>
        </div>

        {/* Main Dashboard Charts Section */}
        <div style={s.chartsRow}>
          {/* Bar Chart: Last 7 Days Processing */}
          <div style={s.barChartCard} className="glass-card">
            <div style={s.cardHeader}>
              <div>
                <h3 style={s.cardTitle}>Processing Volume ({dateRange === '30d' ? 'Last 30 Days' : 'Last 7 Days'})</h3>
                <div style={s.cardSub}>Total Ingested vs Auto-Approved</div>
              </div>
              <div style={s.legendRow}>
                <span style={s.legendDot}><span style={{ ...s.dot, background: 'var(--accent-primary)' }} /> Total</span>
                <span style={s.legendDot}><span style={{ ...s.dot, background: '#22c55e' }} /> Auto Approved</span>
              </div>
            </div>

            <div style={s.chartArea}>
              {data.daily.map((item, idx) => {
                const totalHeight = (item.total / maxBar) * 160
                const autoHeight = (item.auto / maxBar) * 160
                return (
                  <div key={idx} style={s.barColumn}>
                    <div style={s.barsWrapper}>
                      <div 
                        style={{ ...s.barTotal, height: `${totalHeight}px` }} 
                        title={`Total: ${item.total}`}
                      />
                      <div 
                        style={{ ...s.barAuto, height: `${autoHeight}px` }} 
                        title={`Auto Approved: ${item.auto}`}
                      />
                    </div>
                    <div style={s.barLabel}>{item.date}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Donut/Pie Chart & Distribution */}
          <div style={s.pieCard} className="glass-card">
            <h3 style={s.cardTitle}>Routing Breakdown</h3>
            <div style={s.cardSub}>Auto Approved vs Human Review</div>

            <div style={s.donutWrapper}>
              <svg width="150" height="150" viewBox="0 0 42 42" style={s.donutSvg}>
                <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="var(--border-color)" strokeWidth="4" />
                <circle 
                  cx="21" 
                  cy="21" 
                  r="15.915" 
                  fill="transparent" 
                  stroke="#22c55e" 
                  strokeWidth="4.5"
                  strokeDasharray={`${data.approvalRatio.autoApproved} ${100 - data.approvalRatio.autoApproved}`}
                  strokeDashoffset="25"
                />
                <circle 
                  cx="21" 
                  cy="21" 
                  r="15.915" 
                  fill="transparent" 
                  stroke="#eab308" 
                  strokeWidth="4.5"
                  strokeDasharray={`${data.approvalRatio.humanReview} ${100 - data.approvalRatio.humanReview}`}
                  strokeDashoffset={`${25 - data.approvalRatio.autoApproved}`}
                />
              </svg>
              <div style={s.donutCenterText}>
                <div style={s.dcPercent}>{data.approvalRatio.autoApproved}%</div>
                <div style={s.dcLabel}>Auto Pass</div>
              </div>
            </div>

            <div style={s.pieLegendList}>
              <div style={s.pieLegendItem}>
                <span style={{ ...s.dot, background: '#22c55e' }} />
                <span>Auto Approved</span>
                <strong style={s.plVal}>{data.approvalRatio.autoApproved}%</strong>
              </div>
              <div style={s.pieLegendItem}>
                <span style={{ ...s.dot, background: '#eab308' }} />
                <span>Human Review</span>
                <strong style={s.plVal}>{data.approvalRatio.humanReview}%</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Top Failing Fields List */}
        <div style={s.failingCard} className="glass-card">
          <div style={s.cardHeader}>
            <div>
              <h3 style={s.cardTitle}>Top Failing Extraction Fields</h3>
              <div style={s.cardSub}>Fields triggering human review most frequently</div>
            </div>
            <button style={s.linkTextBtn} onClick={() => onNavigate('analytics')}>View Full Analytics →</button>
          </div>

          <div style={s.failList}>
            {data.failingFields.map((f, i) => (
              <div key={i} style={s.failItem}>
                <div style={s.failMeta}>
                  <span style={s.failFieldName}>`{f.field}`</span>
                  <span style={s.failCount}>{f.count} occurrences ({f.rate} failure rate)</span>
                </div>
                <div style={s.progressTrack}>
                  <div 
                    style={{ ...s.progressBar, width: `${parseInt(f.rate) * 5}%` }} 
                  />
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
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '16px'
  },
  title: {
    fontSize: '26px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  headerActions: {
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
  quickNavRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '16px'
  },
  quickNavCard: {
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    cursor: 'pointer'
  },
  qnIcon: {
    fontSize: '26px'
  },
  qnTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  qnSub: {
    fontSize: '12px',
    color: 'var(--text-muted)'
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px'
  },
  kpiCard: {
    padding: '20px'
  },
  kpiHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  kpiLabel: {
    fontSize: '12px',
    fontWeight: '700',
    color: 'var(--text-secondary)'
  },
  kpiTag: {
    fontSize: '10px',
    fontWeight: '700',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  kpiValue: {
    fontSize: '32px',
    fontWeight: '800',
    color: 'var(--text-primary)',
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
  barChartCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '24px'
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  cardSub: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginTop: '2px'
  },
  legendRow: {
    display: 'flex',
    gap: '16px',
    fontSize: '12px',
    color: 'var(--text-secondary)'
  },
  legendDot: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  dot: {
    width: '10px',
    height: '10px',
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
  barColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    flex: 1
  },
  barsWrapper: {
    display: 'flex',
    gap: '4px',
    alignItems: 'flex-end',
    height: '160px'
  },
  barTotal: {
    width: '18px',
    background: 'var(--accent-primary)',
    borderRadius: '4px 4px 0 0',
    transition: 'height 0.3s ease'
  },
  barAuto: {
    width: '18px',
    background: '#22c55e',
    borderRadius: '4px 4px 0 0',
    transition: 'height 0.3s ease'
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
  donutSvg: {
    transform: 'rotate(-90deg)'
  },
  donutCenterText: {
    position: 'absolute',
    textAlign: 'center'
  },
  dcPercent: {
    fontSize: '22px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  dcLabel: {
    fontSize: '10px',
    color: 'var(--text-muted)'
  },
  pieLegendList: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: 'auto'
  },
  pieLegendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: 'var(--text-secondary)'
  },
  plVal: {
    marginLeft: 'auto',
    color: 'var(--text-primary)'
  },
  failingCard: {
    padding: '24px'
  },
  linkTextBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--accent-primary)',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  failList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '16px'
  },
  failItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  failMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px'
  },
  failFieldName: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '600',
    color: 'var(--text-primary)'
  },
  failCount: {
    color: 'var(--text-muted)',
    fontSize: '12px'
  },
  progressTrack: {
    height: '8px',
    borderRadius: '4px',
    background: 'var(--bg-main)',
    overflow: 'hidden'
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)',
    borderRadius: '4px'
  }
}
