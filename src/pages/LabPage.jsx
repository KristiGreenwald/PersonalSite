import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FlaskConical, Grid3X3, ExternalLink } from 'lucide-react'
import { APPS } from '../data/apps'
import AppDetailPage from '../components/AppDetailPage'
import NewsletterCTA from '../components/NewsletterCTA'

const STATUS_DOT = {
  live: 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.8)]',
  beta: 'bg-blue shadow-[0_0_8px_rgba(0,0,255,0.8)]',
  development: 'bg-muted',
}
const STATUS_LABEL = { live: 'Live', beta: 'Beta', development: 'In Development' }

function AppCard({ app, onView, index = 0 }) {
  const dot = STATUS_DOT[app.status] || STATUS_DOT.development
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="card-glass p-5 cursor-pointer group relative overflow-hidden"
      onClick={() => onView(app)}
      id={`app-card-${app.id}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onView(app)}
      aria-label={`View ${app.name}`}
    >
      {/* Accent glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${app.accentColor}12, transparent 70%)` }} />

      {/* Status dot */}
      <div className="absolute top-4 right-4">
        <div className={`w-2 h-2 rounded-full ${dot}`} title={STATUS_LABEL[app.status]} />
      </div>

      <div className="flex items-start gap-4 mb-4">
        <img
          src={app.icon}
          alt={`${app.name} icon`}
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ boxShadow: `0 0 16px ${app.accentColor}40` }}
        />
        <div className="flex-1 min-w-0">
          <p className="font-mono text-xs text-muted mb-1">{app.category}</p>
          <h3 className="font-sans font-bold text-primary text-lg leading-tight">{app.name}</h3>
          <p className="font-body text-sm text-primary/60 mt-1 leading-snug line-clamp-2">{app.tagline}</p>
        </div>
      </div>

      <p className="font-body text-xs text-muted leading-5 line-clamp-2 mb-4">{app.problem}</p>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
          <span className="font-mono text-xs text-muted">{STATUS_LABEL[app.status] || 'In Development'}</span>
        </div>
        <motion.button whileHover={{ x: 3 }}
          className="flex items-center gap-1.5 font-sans font-semibold text-xs uppercase tracking-wider"
          style={{ color: app.accentColor }}>
          View Case Study <ExternalLink size={11} />
        </motion.button>
      </div>

      {/* Bottom glow line */}
      <div className="absolute inset-x-0 bottom-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${app.accentColor}80, transparent)` }} />
    </motion.div>
  )
}

export default function LabPage() {
  const [activeApp, setActiveApp] = useState(null)

  return (
    <main className="min-h-screen bg-base pt-16">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-blue opacity-[0.04] blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,255,0.5) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-6">
              <FlaskConical size={16} className="text-neon" />
              <span className="section-label mb-0">The Lab</span>
            </div>
            <h1 className="font-sans font-bold text-5xl md:text-6xl text-primary mb-6 leading-tight">
              Enterprise-Grade AI,<br />
              <span className="text-gradient-blue">Built for Humans.</span>
            </h1>
            <p className="font-body text-lg text-primary/60 max-w-2xl leading-8">
              Five products built with the same technical depth as Big Tech systems —
              designed for real problems, real people, and startup economics.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-8">
            {[
              { value: '5', label: 'Products' },
              { value: '1', label: 'Live App' },
              { value: '4', label: 'In Development' },
              { value: '∞', label: 'Ambition' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-sans font-black text-3xl text-gradient-blue leading-none">{stat.value}</div>
                <div className="font-mono text-xs text-muted mt-1 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* App Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-8">
          <Grid3X3 size={14} className="text-muted" />
          <span className="font-mono text-xs text-muted uppercase tracking-widest">All Projects</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {APPS.map((app, i) => (
            <AppCard key={app.id} app={app} onView={setActiveApp} index={i} />
          ))}
        </div>
      </section>

      <NewsletterCTA />

      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue flex items-center justify-center font-sans font-bold text-white text-xs">KG</div>
            <span className="font-mono text-xs text-muted">Kris Greenwald · The Tech Translator</span>
          </div>
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Kris Greenwald.</p>
        </div>
      </footer>

      <AnimatePresence>
        {activeApp && <AppDetailPage app={activeApp} onClose={() => setActiveApp(null)} />}
      </AnimatePresence>
    </main>
  )
}
