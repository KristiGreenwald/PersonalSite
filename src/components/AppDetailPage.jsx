import { useEffect, useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ExternalLink, X, ChevronLeft, ChevronRight,
  Globe, Code2, Database, Shield, Server, Cpu, CreditCard,
  Smartphone, Zap, Layers, RefreshCw, MessageSquare,
} from 'lucide-react'

const CATEGORY_ICON = {
  Frontend: <Code2 size={13} />,
  Database: <Database size={13} />,
  AI: <Cpu size={13} />,
  Auth: <Shield size={13} />,
  Infra: <Server size={13} />,
  Payments: <CreditCard size={13} />,
  Mobile: <Smartphone size={13} />,
  Desktop: <Layers size={13} />,
  System: <Zap size={13} />,
  Backend: <Server size={13} />,
  Integration: <RefreshCw size={13} />,
  Data: <Database size={13} />,
  'Real-time': <Zap size={13} />,
  Web: <Globe size={13} />,
  Comms: <MessageSquare size={13} />,
}

const STATUS_CONFIG = {
  live: { label: 'Live', color: '#22c55e', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)' },
  beta: { label: 'Beta', color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)' },
  development: { label: 'In Development', color: '#888', bg: 'rgba(136,136,136,0.1)', border: 'rgba(136,136,136,0.3)' },
}

// ─────────────────────────────────────────────────────────────
// Helper components
// ─────────────────────────────────────────────────────────────

function SectionLabel({ label, accentColor }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-px flex-1" style={{ background: `${accentColor}25` }} />
      <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>{label}</span>
      <div className="h-px flex-1" style={{ background: `${accentColor}25` }} />
    </div>
  )
}

function Screenshots({ screenshots, accentColor, appName }) {
  const [idx, setIdx] = useState(0)
  const hasScreenshots = screenshots && screenshots.length > 0

  if (!hasScreenshots) {
    return (
      <div className="rounded-2xl border border-border flex items-center justify-center h-64"
        style={{ background: 'var(--color-surface-2)' }}>
        <div className="text-center">
          <div className="text-4xl mb-3">🖥️</div>
          <div className="font-mono text-xs text-muted">Screenshots coming soon</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-border group"
      style={{ background: 'var(--color-surface-2)' }}>
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={screenshots[idx]}
          alt={`${appName} screenshot ${idx + 1}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="w-full object-contain"
        />
      </AnimatePresence>
      {screenshots.length > 1 && (
        <>
          <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
            style={{ background: 'rgba(0,0,0,0.5)' }}>
            <ChevronLeft size={16} className="text-white" />
          </button>
          <button onClick={() => setIdx(i => Math.min(screenshots.length - 1, i + 1))} disabled={idx === screenshots.length - 1}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
            style={{ background: 'rgba(0,0,0,0.5)' }}>
            <ChevronRight size={16} className="text-white" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {screenshots.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)}
                className="w-1.5 h-1.5 rounded-full transition-all"
                style={{ background: i === idx ? accentColor : 'rgba(255,255,255,0.35)', transform: i === idx ? 'scale(1.4)' : 'scale(1)' }} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function TechStackGrid({ techStack, accentColor }) {
  const categories = [...new Set(techStack.map(t => t.category))]
  return (
    <div className="space-y-6">
      {categories.map(cat => (
        <div key={cat}>
          <div className="flex items-center gap-2 mb-3">
            <span style={{ color: accentColor }}>{CATEGORY_ICON[cat] || <Code2 size={13} />}</span>
            <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>{cat}</span>
          </div>
          <div className="space-y-2">
            {techStack.filter(t => t.category === cat).map(tech => (
              <motion.div key={tech.name} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="flex gap-3 p-3 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
                <div className="font-sans font-bold text-sm text-primary flex-shrink-0 w-36 leading-tight">{tech.name}</div>
                <div className="font-body text-xs text-muted leading-5">{tech.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function LearningsSection({ learnings, accentColor }) {
  const { problem, design, brand, business } = learnings

  return (
    <div className="space-y-12">
      {/* Problem */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-black" style={{ background: accentColor }}>1</div>
          <h3 className="font-sans font-bold text-xl text-primary">The Problem</h3>
        </div>
        <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface)', borderColor: `${accentColor}30` }}>
          <div className="font-mono text-sm font-bold mb-3" style={{ color: accentColor }}>{problem.headline}</div>
          <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{problem.body}</p>
        </div>
      </motion.div>

      {/* Design Decisions */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-black" style={{ background: accentColor }}>2</div>
          <h3 className="font-sans font-bold text-xl text-primary">Design Decisions</h3>
        </div>
        <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface)', borderColor: `${accentColor}30` }}>
          <div className="font-mono text-sm font-bold mb-3" style={{ color: accentColor }}>{design.headline}</div>
          <p className="font-body text-sm leading-7 mb-5" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{design.body}</p>
          {design.decisions && (
            <div className="space-y-2">
              {design.decisions.map((d, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: accentColor }} />
                  <p className="font-body text-xs leading-5 text-muted">{d}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Brand Look */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-black" style={{ background: accentColor }}>3</div>
          <h3 className="font-sans font-bold text-xl text-primary">Brand Look</h3>
        </div>
        <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface)', borderColor: `${accentColor}30` }}>
          <div className="font-mono text-sm font-bold mb-1" style={{ color: accentColor }}>{brand.headline}</div>
          <div className="font-mono text-xs text-muted mb-4 italic">"{brand.tagline}"</div>
          <div className="flex gap-2 mb-4 flex-wrap">
            {brand.colors.map((c, i) => (
              <div key={c} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl border border-border" style={{ background: c }} />
                <span className="font-mono text-muted" style={{ fontSize: '9px' }}>{brand.colorLabels[i]}</span>
              </div>
            ))}
          </div>
          <div className="mb-3">
            <span className="font-mono text-xs font-bold text-muted uppercase tracking-widest mr-2">Typography</span>
            <span className="font-body text-xs text-muted">{brand.font}</span>
          </div>
          <p className="font-body text-xs leading-5 text-muted">{brand.logoRationale}</p>
        </div>
      </motion.div>

      {/* Business Breakdown */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-black" style={{ background: accentColor }}>4</div>
          <h3 className="font-sans font-bold text-xl text-primary">Business Breakdown</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Business Model', value: business.model },
            { label: 'Market', value: business.market },
            { label: 'Moat', value: business.moat },
            { label: 'Key Insight', value: business.insight },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: `${accentColor}20` }}>
              <div className="font-mono text-xs font-bold mb-2 uppercase tracking-widest" style={{ color: accentColor }}>{item.label}</div>
              <p className="font-body text-xs leading-5 text-muted">{item.value}</p>
            </div>
          ))}
        </div>
        {business.keyMetrics && (
          <div className="mt-4 rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: `${accentColor}20` }}>
            <div className="font-mono text-xs font-bold mb-3 uppercase tracking-widest" style={{ color: accentColor }}>Key Metrics to Track</div>
            <div className="flex flex-wrap gap-2">
              {business.keyMetrics.map((m) => (
                <span key={m} className="font-mono text-xs px-2.5 py-1 rounded-lg border"
                  style={{ borderColor: `${accentColor}30`, background: `${accentColor}08`, color: accentColor }}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

function FutureSection({ future, accentColor }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: `${accentColor}35`, background: `linear-gradient(135deg, ${accentColor}06 0%, transparent 60%)` }}>
      {/* Header */}
      <div className="p-6 border-b" style={{ borderColor: `${accentColor}20` }}>
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-xs px-2 py-0.5 rounded font-bold"
            style={{ background: `${accentColor}15`, color: accentColor }}>🔭 What's Next</span>
        </div>
        <h3 className="font-sans font-black text-2xl text-primary mb-1">{future.headline}</h3>
        <p className="font-mono text-xs" style={{ color: accentColor }}>{future.subheadline}</p>
      </div>
      {/* Body */}
      <div className="p-6">
        <p className="font-body text-sm leading-7 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{future.body}</p>
        {/* Compute Slot Cards */}
        {future.slots && (
          <div className="space-y-3 mb-8">
            {future.slots.map((slot, i) => (
              <motion.div key={slot.num}
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl border"
                style={{ background: 'var(--color-surface)', borderColor: `${slot.color}25` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-black text-sm flex-shrink-0 text-black"
                  style={{ background: slot.color }}>
                  {slot.num}
                </div>
                <div className="flex-1">
                  <div className="font-sans font-bold text-sm mb-2" style={{ color: slot.color }}>{slot.name}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="font-mono text-xs text-muted mb-1">Copy in →</div>
                      <div className="font-body text-xs leading-4" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>{slot.input}</div>
                    </div>
                    <div className="rounded-lg p-2.5" style={{ background: `${slot.color}08`, border: `1px solid ${slot.color}20` }}>
                      <div className="font-mono text-xs mb-1" style={{ color: slot.color }}>Paste out →</div>
                      <div className="font-body text-xs leading-4" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>{slot.output}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        {/* Closing insight */}
        <div className="rounded-xl border p-4 flex gap-3 items-start"
          style={{ background: `${accentColor}06`, borderColor: `${accentColor}25` }}>
          <span className="text-lg flex-shrink-0">🧠</span>
          <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{future.insight}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────

export default function AppDetailPage({ app, onClose }) {
  const scrollRef = useRef()
  const status = STATUS_CONFIG[app.status] || STATUS_CONFIG.development
  const handleClose = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const esc = (e) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', esc) }
  }, [handleClose])

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }} className="fixed inset-0 z-[200] flex flex-col"
      style={{ background: 'var(--color-base)' }}>

      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: app.accentColor }} />

      {/* Navbar */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> Back to The Lab
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <img src={app.icon} alt={app.name} className="w-5 h-5 rounded-lg object-cover" />
            <span className="font-sans text-sm font-bold text-primary">{app.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2 py-0.5 rounded-full"
              style={{ color: status.color, background: status.bg, border: `1px solid ${status.border}` }}>
              {status.label}
            </span>
            <button onClick={handleClose} className="p-2 rounded-full hover:bg-surface-3 transition-colors" aria-label="Close">
              <X size={16} className="text-muted" />
            </button>
          </div>
        </div>
      </div>

      {/* Single scrolling page */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">

          {/* ── HERO ──────────────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-6 flex-wrap">
            <img src={app.icon} alt={app.name}
              className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
              style={{ boxShadow: `0 0 32px ${app.accentColor}40` }} />
            <div className="flex-1">
              <div className="font-mono text-xs text-muted mb-1">{app.category}</div>
              <h1 className="font-sans font-black text-4xl md:text-5xl text-primary leading-tight mb-2">{app.name}</h1>
              <p className="font-body text-lg mb-5" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>{app.tagline}</p>
              <div className="flex flex-wrap gap-3">
                {app.links.web ? (
                  <a href={app.links.web} target="_blank" rel="noopener noreferrer"
                    className="btn-blue py-2 px-5 text-sm flex items-center gap-2"
                    style={{ background: app.accentColor, borderColor: app.accentColor }}>
                    {app.getLabel} <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="font-mono text-xs px-4 py-2 rounded-xl border opacity-50 cursor-not-allowed"
                    style={{ borderColor: 'var(--color-border)', color: 'rgb(var(--text-primary) / 0.4)' }}>
                    {app.getLabel}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* ── SCREENSHOTS ──────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel label="Screenshots" accentColor={app.accentColor} />
            <Screenshots screenshots={app.screenshots} accentColor={app.accentColor} appName={app.name} />
          </motion.div>

          {/* ── PROBLEM + SOLUTION ───────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel label="The Product" accentColor={app.accentColor} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface)', borderColor: `${app.accentColor}25` }}>
                <div className="font-mono text-xs font-bold uppercase tracking-widest mb-3" style={{ color: app.accentColor }}>The Problem</div>
                <p className="font-body text-sm leading-7 text-muted">{app.problem}</p>
              </div>
              <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface)', borderColor: `${app.accentColor}25` }}>
                <div className="font-mono text-xs font-bold uppercase tracking-widest mb-3" style={{ color: app.accentColor }}>The Solution</div>
                <p className="font-body text-sm leading-7 text-muted">{app.solution}</p>
              </div>
            </div>
          </motion.div>

          {/* ── HOW TO GET IT ────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel label="How to Get It" accentColor={app.accentColor} />
            <div className="rounded-2xl border p-6" style={{ background: 'var(--color-surface-2)', borderColor: 'var(--color-border)' }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Web App', value: app.links.web, icon: <Globe size={16} /> },
                  { label: 'iOS', value: app.links.ios, icon: <Smartphone size={16} /> },
                  { label: 'Android', value: app.links.android, icon: <Smartphone size={16} /> },
                  { label: 'Product Hunt', value: app.links.productHunt, icon: <ExternalLink size={16} /> },
                ].map((link) => (
                  <div key={link.label}
                    className={`rounded-xl border p-4 text-center transition-all ${link.value ? 'cursor-pointer' : 'opacity-40'}`}
                    style={{ borderColor: link.value ? `${app.accentColor}40` : 'var(--color-border)', background: link.value ? `${app.accentColor}06` : 'var(--color-surface)' }}
                    onClick={() => link.value && window.open(link.value, '_blank')}>
                    <div className="flex justify-center mb-2" style={{ color: link.value ? app.accentColor : 'rgb(var(--text-primary) / 0.3)' }}>{link.icon}</div>
                    <div className="font-mono text-xs font-bold" style={{ color: link.value ? app.accentColor : 'rgb(var(--text-primary) / 0.3)' }}>{link.label}</div>
                    <div className="font-mono text-xs text-muted mt-0.5">{link.value ? 'Available' : 'Coming Soon'}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── TECH STACK ───────────────────────────────────────── */}
          {app.learnings?.techStack && (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel label="Technology Stack" accentColor={app.accentColor} />
              <p className="font-body text-sm text-muted leading-6 mb-6">
                Built with the same architectural thinking used in enterprise systems — chosen for scalability, maintainability, and developer velocity.
              </p>
              <TechStackGrid techStack={app.learnings.techStack} accentColor={app.accentColor} />
            </motion.div>
          )}

          {/* ── LEARNINGS ────────────────────────────────────────── */}
          {app.learnings && (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel label="Behind the Build" accentColor={app.accentColor} />
              <p className="font-body text-sm text-muted leading-6 mb-8">
                Every product is a portfolio of decisions. Here's how I thought about the problem, the design, the brand, and the business model.
              </p>
              <LearningsSection learnings={app.learnings} accentColor={app.accentColor} />
            </motion.div>
          )}

          {/* ── ROADMAP ──────────────────────────────────────────── */}
          {app.learnings?.future && (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel label="The Roadmap" accentColor={app.accentColor} />
              <FutureSection future={app.learnings.future} accentColor={app.accentColor} />
            </motion.div>
          )}

        </div>
      </div>
    </motion.div>
  )
}
