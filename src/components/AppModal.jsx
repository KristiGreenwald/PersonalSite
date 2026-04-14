import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useCallback } from 'react'
import { X, ExternalLink, Globe, Smartphone, Star, Cpu } from 'lucide-react'

const STATUS_BADGE = {
  live: { label: 'Live', color: 'text-neon', bg: 'bg-neon/10 border-neon/30' },
  beta: { label: 'Beta', color: 'text-blue-bright', bg: 'bg-blue/10 border-blue/30' },
  development: { label: 'In Development', color: 'text-muted', bg: 'bg-surface-3 border-border' },
}

export default function AppModal({ app, onClose }) {
  const handleEsc = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [handleEsc])

  if (!app) return null

  const status = STATUS_BADGE[app.status] || STATUS_BADGE.development
  const hasAnyLink = app.links.web || app.links.ios || app.links.android || app.links.productHunt

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 modal-backdrop"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        role="dialog"
        aria-modal="true"
        aria-label={`${app.name} — App Details`}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-blue-glow-lg no-scrollbar"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border-bright)',
          }}
          id={`modal-${app.id}`}
        >
          {/* Close button */}
          <button
            id={`close-modal-${app.id}`}
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full text-muted hover:text-primary transition-colors border border-border"
            style={{ background: 'var(--color-surface-3)' }}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div className="p-6 pb-4 border-b border-border">
            <div className="flex items-start gap-4">
              <motion.img
                src={app.icon}
                alt={`${app.name} icon`}
                className="w-20 h-20 rounded-2xl flex-shrink-0 object-cover"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                style={{ boxShadow: `0 0 20px ${app.accentColor}40` }}
              />
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border ${status.bg} ${status.color}`}>
                    {status.label}
                  </span>
                </div>
                <h2 className="font-sans font-bold text-2xl text-primary leading-tight">{app.name}</h2>
                <p className="font-mono text-xs text-muted mt-0.5">{app.category}</p>
                <p className="font-body text-sm text-primary/70 mt-2 leading-relaxed">{app.tagline}</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-4 flex items-center gap-3 flex-wrap">
              {app.links.web ? (
                <a
                  href={app.links.web}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`cta-${app.id}`}
                  className="btn-neon"
                >
                  <ExternalLink size={14} />
                  {app.getLabel}
                </a>
              ) : (
                <button disabled id={`cta-${app.id}`} className="btn-neon opacity-60 cursor-not-allowed">
                  {app.getLabel}
                </button>
              )}
              {hasAnyLink && (
                <div className="flex gap-2">
                  {app.links.ios && (
                    <a href={app.links.ios} target="_blank" rel="noopener noreferrer" className="btn-ghost py-2 px-3 text-xs">
                      <Smartphone size={12} /> iOS
                    </a>
                  )}
                  {app.links.android && (
                    <a href={app.links.android} target="_blank" rel="noopener noreferrer" className="btn-ghost py-2 px-3 text-xs">
                      <Smartphone size={12} /> Android
                    </a>
                  )}
                  {app.links.productHunt && (
                    <a href={app.links.productHunt} target="_blank" rel="noopener noreferrer" className="btn-ghost py-2 px-3 text-xs">
                      <Star size={12} /> Product Hunt
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Problem / Solution */}
            <div className="space-y-4">
              <div>
                <div className="section-label">The Problem</div>
                <p className="font-body text-sm text-primary/60 leading-7">{app.problem}</p>
              </div>
              <div>
                <div className="section-label">The Solution</div>
                <p className="font-body text-sm text-primary/80 leading-7">{app.solution}</p>
              </div>
            </div>

            {/* Screenshot placeholder */}
            <div>
              <div className="section-label">Screenshots</div>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-48 h-32 rounded-xl border border-border flex items-center justify-center"
                    style={{ background: 'var(--color-surface-3)', borderColor: `${app.accentColor}20` }}
                  >
                    <Globe size={20} className="text-muted" />
                  </div>
                ))}
              </div>
            </div>

            {/* Translator's Note */}
            <div className="rounded-2xl border p-5" style={{ borderColor: `${app.accentColor}30`, background: `${app.accentColor}08` }}>
              <div className="flex items-center gap-2 mb-3">
                <Cpu size={14} style={{ color: app.accentColor }} />
                <span className="font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: app.accentColor }}>
                  The Translator's Note
                </span>
              </div>
              <p className="font-body text-sm text-primary/70 leading-7">{app.translatorNote}</p>
            </div>

            {/* Trust bar */}
            <div className="rounded-xl border border-border px-4 py-3 text-center" style={{ background: 'var(--color-surface-3)' }}>
              <p className="font-mono text-xs text-muted tracking-wide">
                Built by a{' '}
                <span className="text-primary font-semibold">Microsoft PM</span> ·{' '}
                <span className="text-primary font-semibold">Lawyer</span> ·{' '}
                <span className="text-primary font-semibold">MBA</span>
                {' '}—{' '}
                <span className="text-blue">Enterprise-grade AI for your startup.</span>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
