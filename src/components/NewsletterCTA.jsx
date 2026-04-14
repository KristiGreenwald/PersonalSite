import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Zap } from 'lucide-react'

export default function NewsletterCTA({ variant = 'banner' }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  if (variant === 'minimal') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-border p-6"
        style={{ background: 'var(--color-surface)' }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={16} className="text-neon" />
          <span className="font-mono text-xs text-neon tracking-widest uppercase">The AI Builder's Brief</span>
        </div>
        <p className="font-body text-sm text-primary/70 mb-4">Big Tech news translated into startup moves.</p>
        {submitted ? (
          <p className="font-mono text-sm text-neon">You're in. 🚀</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 rounded-lg px-3 py-2 text-sm text-primary placeholder-muted focus:outline-none focus:ring-1 focus:ring-blue transition-all font-body border border-border"
              style={{ background: 'var(--color-surface-3)' }}
              required
            />
            <button type="submit" className="btn-neon py-2 px-4 text-xs">
              <ArrowRight size={14} />
            </button>
          </form>
        )}
      </motion.div>
    )
  }

  return (
    <section id="newsletter-cta" className="relative overflow-hidden border-t border-border">
      {/* Background orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] orb bg-blue" style={{ opacity: 0.06 }} />

      <div className="relative max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-neon/30 bg-neon/5">
            <Zap size={14} className="text-neon" />
            <span className="font-mono text-xs text-neon tracking-widest uppercase">Free Newsletter</span>
          </div>

          <h2 className="font-sans font-bold text-4xl md:text-5xl text-primary mb-4 leading-tight">
            The AI Builder's Brief
          </h2>

          <p className="font-body text-lg text-primary/60 max-w-2xl mx-auto mb-3 leading-relaxed">
            Big Tech news translated into startup moves.
          </p>
          <p className="font-body text-base text-primary/50 max-w-xl mx-auto mb-10 leading-relaxed">
            Get the playbook, the news, and the apps.
            <br />Every week. No fluff. Just signal.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-neon/30 bg-neon/10"
            >
              <span className="text-2xl">🚀</span>
              <span className="font-sans font-bold text-neon">You're in. Welcome to the Brief.</span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              id="newsletter-form"
            >
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-full pl-10 pr-4 py-3.5 text-sm text-primary placeholder-muted focus:outline-none focus:ring-1 focus:ring-blue transition-all font-body border border-border"
                  style={{ background: 'var(--color-surface-2)' }}
                  required
                  id="newsletter-email-input"
                />
              </div>
              <button type="submit" id="newsletter-submit" className="btn-neon whitespace-nowrap">
                Subscribe Free <ArrowRight size={14} />
              </button>
            </form>
          )}

          <p className="mt-4 font-mono text-xs text-muted">
            No spam. Unsubscribe anytime. Trusted by founders & PMs.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
