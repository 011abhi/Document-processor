import React from 'react'

export function LandingPage({ onGetStarted, onNavigate }) {
  return (
    <div style={s.page}>
      {/* Hero Section */}
      <section style={s.heroSection}>
        <div style={s.heroContainer}>
          <div style={s.heroBadge}>⚡ Next-Gen AI Document Intelligence</div>
          <h1 style={s.heroTitle}>
            Transform Unstructured Invoices & Contracts into <span style={s.gradientText}>Actionable Data in Seconds</span>
          </h1>
          <p style={s.heroSub}>
            DocuMind AI automatically scans, extracts key fields, runs strict rule validation, and auto-approves 70%+ of documents without human intervention.
          </p>
          
          <div style={s.ctaGroup}>
            <button style={s.primaryCta} onClick={onGetStarted}>
              Get Started Free →
            </button>
            <button style={s.secondaryCta} onClick={() => onNavigate('workflow')}>
              Explore AI Pipeline
            </button>
          </div>

          {/* Product Statistics */}
          <div style={s.statsGrid}>
            <div style={s.statCard} className="glass-card">
              <div style={s.statNumber}>94%</div>
              <div style={s.statLabel}>Extraction Accuracy</div>
              <div style={s.statSub}>Sub-field level neural precision</div>
            </div>
            <div style={s.statCard} className="glass-card">
              <div style={{ ...s.statNumber, color: '#22c55e' }}>70%</div>
              <div style={s.statLabel}>Auto-Approval Rate</div>
              <div style={s.statSub}>Zero-touch automated routing</div>
            </div>
            <div style={s.statCard} className="glass-card">
              <div style={{ ...s.statNumber, color: '#3b82f6' }}>&lt;2s</div>
              <div style={s.statLabel}>Avg Processing Time</div>
              <div style={s.statSub}>Instant OCR & field parsing</div>
            </div>
          </div>

          {/* Interactive Interactive Dashboard Mockup Preview */}
          <div style={s.mockupContainer} className="glass-card">
            <div style={s.mockupHeader}>
              <div style={s.dots}>
                <span style={{ ...s.dot, background: '#ef4444' }} />
                <span style={{ ...s.dot, background: '#eab308' }} />
                <span style={{ ...s.dot, background: '#22c55e' }} />
              </div>
              <div style={s.mockupTitle}>DocuMind AI Live Dashboard Preview</div>
              <div style={{ width: 40 }} />
            </div>
            <div style={s.mockupBody}>
              <div style={s.mockupKpiRow}>
                <div style={s.miniKpi}>
                  <div style={s.miniKpiLabel}>Auto-Approval Rate</div>
                  <div style={{ ...s.miniKpiValue, color: '#22c55e' }}>73.4%</div>
                </div>
                <div style={s.miniKpi}>
                  <div style={s.miniKpiLabel}>Processed Today</div>
                  <div style={s.miniKpiValue}>1,428</div>
                </div>
                <div style={s.miniKpi}>
                  <div style={s.miniKpiLabel}>Pending Review</div>
                  <div style={{ ...s.miniKpiValue, color: '#eab308' }}>3</div>
                </div>
                <div style={s.miniKpi}>
                  <div style={s.miniKpiLabel}>Avg Confidence</div>
                  <div style={{ ...s.miniKpiValue, color: '#3b82f6' }}>92.8%</div>
                </div>
              </div>

              <div style={s.mockupDetail}>
                <div style={s.mockupDocInfo}>
                  <span style={s.docBadge}>PDF Invoice</span>
                  <span style={s.docName}>invoice_apple_june_2026.pdf</span>
                  <span style={s.statusSuccess}>Auto Approved (96% Confidence)</span>
                </div>
                <div style={s.mockupGrid}>
                  <div style={s.mockField}><span style={s.fKey}>Vendor:</span> <span style={s.fVal}>Apple Inc</span></div>
                  <div style={s.mockField}><span style={s.fKey}>Invoice #:</span> <span style={s.fVal}>INV-884920</span></div>
                  <div style={s.mockField}><span style={s.fKey}>Date:</span> <span style={s.fVal}>2026-07-28</span></div>
                  <div style={s.mockField}><span style={s.fKey}>Amount:</span> <span style={s.fVal}>$4,946.70</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section id="features" style={s.section}>
        <div style={s.sectionContainer}>
          <div style={s.sectionHeader}>
            <h2 style={s.sectionTitle}>Built for High-Volume Document Workflows</h2>
            <p style={s.sectionSub}>Everything you need to automate invoice processing, contract analysis, and data entry.</p>
          </div>

          <div style={s.featuresGrid}>
            <div style={s.featureCard} className="glass-card glass-card-hover">
              <div style={{ ...s.featureIcon, background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>🔍</div>
              <h3 style={s.featureTitle}>Automated OCR & NER</h3>
              <p style={s.featureDesc}>Extract text from PDF scans, images, and digital documents with deep neural layout analysis.</p>
            </div>

            <div style={s.featureCard} className="glass-card glass-card-hover">
              <div style={{ ...s.featureIcon, background: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' }}>⚖️</div>
              <h3 style={s.featureTitle}>Real-time Validation</h3>
              <p style={s.featureDesc}>Verify mathematical totals, due dates, currency standards, and mandatory tax field schemas automatically.</p>
            </div>

            <div style={s.featureCard} className="glass-card glass-card-hover">
              <div style={{ ...s.featureIcon, background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' }}>🎯</div>
              <h3 style={s.featureTitle}>Confidence Scoring & Routing</h3>
              <p style={s.featureDesc}>Smart routing engine sends high-confidence documents directly to ERP, while low-confidence files route to human review.</p>
            </div>

            <div style={s.featureCard} className="glass-card glass-card-hover">
              <div style={{ ...s.featureIcon, background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>⚡</div>
              <h3 style={s.featureTitle}>Human-in-the-Loop Queue</h3>
              <p style={s.featureDesc}>Lightning-fast review interface equipped with keyboard shortcuts (`A` / `R`) for manual verification.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={s.howSection}>
        <div style={s.sectionContainer}>
          <div style={s.sectionHeader}>
            <h2 style={s.sectionTitle}>3 Simple Steps to Automation</h2>
            <p style={s.sectionSub}>Seamless processing from raw document upload to verified ERP ingestion.</p>
          </div>

          <div style={s.stepsGrid}>
            <div style={s.stepCard} className="glass-card">
              <div style={s.stepNum}>01</div>
              <h4 style={s.stepTitle}>Upload Document</h4>
              <p style={s.stepDesc}>Drag & drop PDFs, PNGs, or JPGs via our intuitive portal or API endpoint.</p>
            </div>

            <div style={s.stepConnector}>→</div>

            <div style={s.stepCard} className="glass-card">
              <div style={s.stepNum}>02</div>
              <h4 style={s.stepTitle}>AI Extraction & Scoring</h4>
              <p style={s.stepDesc}>OCR extracts text; LLMs parse entity fields and calculate field-level confidence scores.</p>
            </div>

            <div style={s.stepConnector}>→</div>

            <div style={s.stepCard} className="glass-card">
              <div style={s.stepNum}>03</div>
              <h4 style={s.stepTitle}>Validation & Routing</h4>
              <p style={s.stepDesc}>High-confidence items auto-approve; ambiguous items flag for 1-click human review.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action bar */}
      <section style={s.ctaSection}>
        <div style={s.ctaContainer} className="glass-card">
          <h2 style={s.ctaTitle}>Ready to Automate Your Document Processing?</h2>
          <p style={s.ctaSub}>Join hundreds of teams saving 15+ hours per week on manual invoice entry.</p>
          <button style={s.ctaBtn} onClick={onGetStarted}>Start Processing Now →</button>
        </div>
      </section>
    </div>
  )
}

const s = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  heroSection: {
    padding: '80px 24px 60px 24px',
    background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.15), rgba(255, 255, 255, 0))'
  },
  heroContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  heroBadge: {
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: '9999px',
    background: 'var(--accent-light)',
    color: 'var(--accent-primary)',
    fontSize: '13px',
    fontWeight: '700',
    marginBottom: '20px'
  },
  heroTitle: {
    fontSize: '46px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1.15',
    letterSpacing: '-0.02em',
    maxWidth: '900px',
    marginBottom: '20px'
  },
  gradientText: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #60a5fa 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSub: {
    fontSize: '18px',
    color: 'var(--text-secondary)',
    maxWidth: '720px',
    lineHeight: '1.6',
    marginBottom: '32px'
  },
  ctaGroup: {
    display: 'flex',
    gap: '16px',
    marginBottom: '50px'
  },
  primaryCta: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    border: 'none',
    fontSize: '15px',
    fontWeight: '700',
    padding: '14px 28px',
    borderRadius: '10px',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-glow)'
  },
  secondaryCta: {
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
    fontSize: '15px',
    fontWeight: '600',
    padding: '14px 28px',
    borderRadius: '10px',
    cursor: 'pointer'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    width: '100%',
    maxWidth: '900px',
    marginBottom: '40px'
  },
  statCard: {
    padding: '24px',
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    lineHeight: '1.2'
  },
  statLabel: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '4px'
  },
  statSub: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    marginTop: '2px'
  },
  mockupContainer: {
    width: '100%',
    maxWidth: '900px',
    overflow: 'hidden'
  },
  mockupHeader: {
    background: 'var(--bg-nav)',
    borderBottom: '1px solid var(--border-color)',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  dots: {
    display: 'flex',
    gap: '6px'
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%'
  },
  mockupTitle: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-muted)'
  },
  mockupBody: {
    padding: '24px'
  },
  mockupKpiRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '20px'
  },
  miniKpi: {
    background: 'var(--bg-main)',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid var(--border-subtle)',
    textAlign: 'left'
  },
  miniKpiLabel: {
    fontSize: '10px',
    color: 'var(--text-muted)',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  miniKpiValue: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '2px'
  },
  mockupDetail: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '16px',
    textAlign: 'left'
  },
  mockupDocInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '14px',
    flexWrap: 'wrap'
  },
  docBadge: {
    background: 'var(--accent-light)',
    color: 'var(--accent-primary)',
    fontSize: '11px',
    fontWeight: '700',
    padding: '3px 8px',
    borderRadius: '4px'
  },
  docName: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary)'
  },
  statusSuccess: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#22c55e',
    marginLeft: 'auto'
  },
  mockupGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '10px'
  },
  mockField: {
    fontSize: '12px'
  },
  fKey: {
    color: 'var(--text-muted)'
  },
  fVal: {
    fontWeight: '600',
    color: 'var(--text-primary)'
  },

  /* Sections */
  section: {
    padding: '80px 24px',
    background: 'var(--bg-main)'
  },
  sectionContainer: {
    maxWidth: '1100px',
    margin: '0 auto'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '48px'
  },
  sectionTitle: {
    fontSize: '32px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: '8px'
  },
  sectionSub: {
    fontSize: '16px',
    color: 'var(--text-secondary)'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px'
  },
  featureCard: {
    padding: '28px'
  },
  featureIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    marginBottom: '16px'
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '8px'
  },
  featureDesc: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6'
  },

  howSection: {
    padding: '80px 24px',
    background: 'var(--bg-card)'
  },
  stepsGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'between',
    gap: '16px',
    flexWrap: 'wrap'
  },
  stepCard: {
    flex: '1',
    minWidth: '220px',
    padding: '28px',
    textAlign: 'center'
  },
  stepNum: {
    fontSize: '14px',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    background: 'var(--accent-light)',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px auto'
  },
  stepTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '8px'
  },
  stepDesc: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5'
  },
  stepConnector: {
    fontSize: '24px',
    color: 'var(--text-muted)',
    fontWeight: 'bold'
  },

  ctaSection: {
    padding: '60px 24px 80px 24px'
  },
  ctaContainer: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '48px 32px',
    textAlign: 'center',
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.05) 100%)',
    borderColor: 'var(--accent-primary)'
  },
  ctaTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: '10px'
  },
  ctaSub: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    marginBottom: '24px'
  },
  ctaBtn: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    border: 'none',
    fontSize: '15px',
    fontWeight: '700',
    padding: '14px 32px',
    borderRadius: '10px',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-glow)'
  }
}
