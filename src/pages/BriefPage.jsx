import { motion } from 'framer-motion'
import { Zap, ArrowRight, CheckCircle } from 'lucide-react'
import NewsletterCTA from '../components/NewsletterCTA'

const BENEFITS = [
  'The week\'s biggest AI & startup news — translated into plain language',
  'The specific "startup move" each news item unlocks for founders',
  'New tools and apps from The Lab, as they launch',
  'Early access to new Startup MBA chapters',
  'Honest takes from a Microsoft PM / Lawyer / MBA — no hype',
]

export default function BriefPage() {
  return (
    <main className="min-h-screen bg-base pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-neon opacity-[0.02] blur-[120px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full bg-blue opacity-[0.04] blur-[80px]" />
        </div>

        <div className="relative max-w-3xl mx-auto px-6 py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-neon/30 bg-neon/5">
              <Zap size={14} className="text-neon" />
              <span className="font-mono text-xs text-neon tracking-widest uppercase">Free Weekly Newsletter</span>
            </div>

            <h1 className="font-sans font-bold text-5xl md:text-7xl text-primary mb-6 leading-none">
              The AI<br />Builder's<br />
              <span className="text-gradient-neon">Brief.</span>
            </h1>

            <p className="font-body text-xl text-primary/60 leading-8 mb-4">
              Big Tech news translated into startup moves.
            </p>
            <p className="font-body text-base text-primary/40 leading-7 mb-12 max-w-xl mx-auto">
              Get the playbook, the news, and the apps. Every week, I take the most important AI and tech developments and translate them into concrete actions for founders and builders.
            </p>

            {/* Newsletter form */}
            <form
              onSubmit={(e) => { e.preventDefault(); alert("You're in! 🚀") }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6"
              id="brief-signup-form"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-full px-5 py-4 text-sm text-primary placeholder-muted focus:outline-none focus:ring-1 focus:ring-neon transition-all font-body border border-border"
                style={{ background: 'var(--color-surface-2)' }}
                required
                id="brief-email-input"
              />
              <button type="submit" id="brief-submit" className="btn-neon whitespace-nowrap text-sm">
                Join Free <ArrowRight size={14} />
              </button>
            </form>
            <p className="font-mono text-xs text-muted">Free forever · No spam · Unsubscribe anytime</p>
          </motion.div>
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="section-label">What's Inside</div>
          <h2 className="font-sans font-bold text-3xl text-primary">Every Issue Includes</h2>
        </div>
        <div className="space-y-4">
          {BENEFITS.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 p-4 rounded-xl border border-border"
              style={{ background: 'var(--color-surface)' }}
            >
              <CheckCircle size={18} className="text-neon flex-shrink-0 mt-0.5" />
              <p className="font-body text-sm text-primary/80 leading-6">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* From section */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border p-8 flex flex-col md:flex-row gap-6 items-start"
          style={{ background: 'var(--color-surface-2)' }}
        >
          <div className="w-16 h-16 rounded-2xl bg-blue flex items-center justify-center font-sans font-black text-white text-xl flex-shrink-0 glow-blue">
            KG
          </div>
          <div>
            <div className="section-label">From Kris's Desk</div>
            <h3 className="font-sans font-bold text-xl text-primary mb-3">Why I Write This</h3>
            <p className="font-body text-sm text-primary/60 leading-7">
              I spent years inside Microsoft watching enterprise AI decisions get made — and then I started building products for real people with startup budgets.
              The gap between what big companies know and what founders have access to is enormous. The Brief exists to close that gap.
              Every week, one newsletter. Pure signal.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="mono-tag">Microsoft PM</div>
              <div className="mono-tag">JD / MBA</div>
              <div className="mono-tag">Startup Founder</div>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue flex items-center justify-center font-sans font-bold text-white text-xs">KG</div>
            <span className="font-mono text-xs text-muted">Kris Greenwald · The Tech Translator</span>
          </div>
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Kris Greenwald.</p>
        </div>
      </footer>
    </main>
  )
}
