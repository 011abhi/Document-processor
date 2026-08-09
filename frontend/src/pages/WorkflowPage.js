import React, { useState } from 'react'

export function WorkflowPage() {
  const [activeStep, setActiveStep] = useState(1)

  const steps = [
    {
      id: 1,
      name: 'Upload Document',
      icon: '📤',
      desc: 'Ingest PDF, JPG, PNG, or TIFF files via REST API endpoint or Drag & Drop web interface.',
      details: [
        'File format check (PDF, JPG, PNG, TIFF)',
        'Virus & security scanning',
        'Storage in encrypted bucket',
        'Queue task creation in Celery/Redis'
      ]
    },
    {
      id: 2,
      name: 'OCR Text Extraction',
      icon: '🔍',
      desc: 'Perform high-resolution Optical Character Recognition to extract raw text & coordinates.',
      details: [
        'Pre-processing (deskew, denoising, contrast enhancement)',
        'Tesseract / LayoutLM OCR engine execution',
        'Bounding box coordinate mapping',
        'Raw text block assembly'
      ]
    },
    {
      id: 3,
      name: 'AI Field Extraction',
      icon: '🧠',
      desc: 'Extract structured Key-Value fields (Vendor, Invoice #, Date, Total, Tax, Line Items).',
      details: [
        'Named Entity Recognition (NER) model inference',
        'Zero-shot LLM entity parsing',
        'Regex & regex pattern matching fallbacks',
        'JSON field normalization'
      ]
    },
    {
      id: 4,
      name: 'Validation',
      icon: '⚖️',
      desc: 'Verify mathematical integrity and mandatory business rule compliance.',
      details: [
        'Subtotal + Tax = Total Amount verification',
        'Due Date > Invoice Date sanity check',
        'Valid Vendor & Currency verification',
        'Format validation (ISO dates, numbers)'
      ]
    },
    {
      id: 5,
      name: 'Confidence Score Calculation',
      icon: '🎯',
      desc: 'Compute weighted probability confidence score across extracted fields.',
      details: [
        'OCR token confidence aggregation',
        'Field completeness weighting (Invoice # 30%, Total 40%)',
        'Validation check pass/fail bonus',
        'Final normalized confidence score (0.00 – 1.00)'
      ]
    },
    {
      id: 6,
      name: 'Routing Decision',
      icon: '🔀',
      desc: 'Smart decision gate determines auto-approval or human review queue placement.',
      details: [
        'Threshold check (Score >= 0.85 & rules pass → Auto Approve)',
        'Borderline check (0.60 <= Score < 0.85 → Fast Track Review)',
        'Low score / Rule failure (Score < 0.60 → Priority Review)'
      ]
    },
    {
      id: 7,
      name: 'Final Result',
      icon: '🏁',
      desc: 'Export verified structured payload to ERP, Database, or Downstream Webhook.',
      details: [
        'ERP/SAP Ingestion via webhook',
        'Audit trail & logging entry',
        'Real-time analytics metric update',
        'JSON payload storage'
      ]
    }
  ]

  const current = steps.find(s => s.id === activeStep) || steps[0]

  return (
    <div style={s.page} className="animate-fade-in">
      <div style={s.container}>
        <div style={s.header}>
          <div style={s.badge}>AI Pipeline Architecture</div>
          <h1 style={s.title}>End-to-End AI Document Processing Workflow</h1>
          <p style={s.subtitle}>Explore the 7 automated stages executed on every uploaded document.</p>
        </div>

        {/* 7-Step Pipeline Diagram Bar */}
        <div style={s.pipelineBar} className="glass-card">
          {steps.map((step, idx) => {
            const isActive = step.id === activeStep
            const isPast = step.id < activeStep

            return (
              <React.Fragment key={step.id}>
                <div 
                  style={{
                    ...s.stepNode,
                    borderColor: isActive ? 'var(--accent-primary)' : isPast ? '#22c55e' : 'var(--border-color)',
                    background: isActive ? 'var(--accent-light)' : 'var(--bg-main)'
                  }}
                  onClick={() => setActiveStep(step.id)}
                >
                  <div style={s.stepIcon}>{step.icon}</div>
                  <div style={s.stepNum}>Step 0{step.id}</div>
                  <div style={s.stepName}>{step.name}</div>
                </div>

                {idx < steps.length - 1 && (
                  <div style={s.pipelineConnector}>
                    <span style={{ color: isPast ? '#22c55e' : 'var(--border-color)' }}>➔</span>
                  </div>
                )}
              </React.Fragment>
            )
          })}
        </div>

        {/* Detailed Inspection Card for Active Step */}
        <div style={s.detailCard} className="glass-card animate-fade-in">
          <div style={s.detailHeader}>
            <div style={s.detailIconBox}>{current.icon}</div>
            <div>
              <div style={s.stageTag}>Stage 0{current.id} of 07</div>
              <h2 style={s.detailTitle}>{current.name}</h2>
            </div>
          </div>

          <p style={s.detailDesc}>{current.desc}</p>

          <div style={s.specSection}>
            <h4 style={s.specTitle}>Technical Execution Specifications</h4>
            <ul style={s.specList}>
              {current.details.map((item, i) => (
                <li key={i} style={s.specItem}>
                  <span style={s.checkMark}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={s.navRow}>
            <button 
              style={s.prevBtn}
              disabled={activeStep === 1}
              onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
            >
              ← Previous Stage
            </button>
            <button 
              style={s.nextBtn}
              disabled={activeStep === 7}
              onClick={() => setActiveStep(prev => Math.min(7, prev + 1))}
            >
              Next Stage →
            </button>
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
  header: {
    textAlign: 'center'
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    background: 'var(--accent-light)',
    color: 'var(--accent-primary)',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '10px'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  pipelineBar: {
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflowX: 'auto',
    gap: '8px'
  },
  stepNode: {
    minWidth: '120px',
    padding: '12px 10px',
    borderRadius: '10px',
    border: '2px solid',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    flexShrink: 0
  },
  stepIcon: {
    fontSize: '22px',
    marginBottom: '4px'
  },
  stepNum: {
    fontSize: '10px',
    fontWeight: '800',
    color: 'var(--text-muted)',
    textTransform: 'uppercase'
  },
  stepName: {
    fontSize: '11px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginTop: '2px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  pipelineConnector: {
    fontSize: '16px',
    fontWeight: 'bold',
    flexShrink: 0
  },
  detailCard: {
    padding: '36px',
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%'
  },
  detailHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px'
  },
  detailIconBox: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    background: 'var(--accent-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px'
  },
  stageTag: {
    fontSize: '11px',
    fontWeight: '800',
    color: 'var(--accent-primary)',
    textTransform: 'uppercase'
  },
  detailTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--text-primary)'
  },
  detailDesc: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '24px'
  },
  specSection: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '28px'
  },
  specTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '12px'
  },
  specList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  specItem: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  checkMark: {
    color: '#22c55e',
    fontWeight: 'bold'
  },
  navRow: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  prevBtn: {
    padding: '10px 18px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-main)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    opacity: 1
  },
  nextBtn: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: '700',
    cursor: 'pointer'
  }
}
