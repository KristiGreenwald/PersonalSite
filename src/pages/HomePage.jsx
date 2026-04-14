import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Play, FlaskConical, ChevronRight } from 'lucide-react'
import { APPS } from '../data/apps'
import { CHAPTERS } from '../data/articles'
import AppCard from '../components/AppCard'
import AppModal from '../components/AppModal'
import NewsletterCTA from '../components/NewsletterCTA'

const CREDENTIALS = [
  { label: 'Microsoft PM', detail: 'Big Tech' },
  { label: 'JD · MBA', detail: 'Law & Business' },
  { label: '10+ Years', detail: 'In Business' },
  { label: 'Smart Consultant', detail: 'Founder' },
]

const FEATURED_CHAPTERS = CHAPTERS.slice(0, 3)

export default function HomePage() {
  const [activeApp, setActiveApp] = useState(null)

  return (
    <main className="min-h-screen bg-base">
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue opacity-[0.04] blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue opacity-[0.03] blur-[100px]" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,255,0.4) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-blue/30 bg-blue/5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-neon shadow-[0_0_6px_rgba(204,255,0,0.8)]" />
                <span className="font-mono text-xs text-blue tracking-widest uppercase">The Tech Translator</span>
              </motion.div>

              <h1 className="hero-headline mb-6">
                <span className="block text-primary">Big Tech</span>
                <span className="block text-primary">Insight.</span>
                <span className="block text-gradient-blue">Startup</span>
                <span className="block text-primary">Execution.</span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-body text-lg text-primary/60 leading-8 mb-8 max-w-md"
              >
                I bridge the gap between enterprise-grade AI and the speed of startup execution.
                Microsoft PM. Lawyer. MBA. Founder.
              </motion.p>

              {/* Credential pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-2 mb-10"
              >
                {CREDENTIALS.map((c) => (
                  <div key={c.label} className="px-3 py-1.5 rounded-lg border border-border" style={{ background: 'var(--color-surface-2)' }}>
                    <span className="font-sans text-xs font-semibold text-primary">{c.label}</span>
                    <span className="font-mono text-xs text-muted ml-1">/ {c.detail}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/lab" id="hero-cta-lab" className="btn-neon">
                  Explore The Lab <ArrowRight size={16} />
                </Link>
                <Link to="/brief" id="hero-cta-brief" className="btn-ghost">
                  Get The Brief
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Portrait placeholder + floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative flex justify-center"
            >
              <div className="relative">
                <div
                  className="w-72 h-80 lg:w-80 lg:h-96 rounded-3xl border border-blue/30 flex items-center justify-center overflow-hidden"
                  style={{
                    background: 'var(--color-surface-2)',
                    boxShadow: '0 0 60px rgba(0,0,255,0.15), 0 0 120px rgba(0,0,255,0.06)',
                  }}
                >
                  <div className="text-center">
                    <div className="font-sans font-black text-8xl text-gradient-blue leading-none mb-2">KG</div>
                    <div className="font-mono text-xs text-muted">Portrait Coming Soon</div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none">
                    <div
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/60 to-transparent"
                      style={{ animation: 'scanLine 4s linear infinite' }}
                    />
                  </div>
                </div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-6 px-3 py-2 rounded-xl bg-neon text-black text-xs font-mono font-bold"
                  style={{ boxShadow: '0 0 20px rgba(204,255,0,0.4)' }}
                >
                  🚀 5 Apps in The Lab
                </motion.div>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-4 -left-6 px-3 py-2 rounded-xl border border-blue/30 text-xs font-mono text-blue"
                  style={{ background: 'var(--color-surface)', boxShadow: '0 0 20px rgba(0,0,255,0.1)' }}
                >
                  📖 12-Chapter MBA
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-border to-transparent" />
          <div className="w-1.5 h-1.5 rounded-full bg-blue" />
        </motion.div>
      </section>

      {/* ─── SECTION TEASERS ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <FlaskConical size={20} className="text-neon" />,
              label: 'The Lab',
              href: '/lab',
              title: '5 Apps. Enterprise AI.',
              body: 'From career tools to maternal health to genomics — five products built with the architecture of Big Tech, designed for real people.',
              cta: 'Explore The Lab',
            },
            {
              icon: <BookOpen size={20} className="text-blue" />,
              label: 'Articles',
              href: '/articles',
              title: 'The Startup MBA',
              body: '12 chapters breaking down the business models, growth frameworks, and strategic pivots behind the world\'s most iconic startups.',
              cta: 'Start Reading',
            },
            {
              icon: <Play size={20} className="text-primary" />,
              label: 'Videos',
              href: '/videos',
              title: 'The Playbook Series',
              body: 'Deep-dives into startup strategy + daily \'News Translator\' shorts — Big Tech headlines decoded for founders.',
              cta: 'Watch Now',
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-glass p-6 group"
            >
              <div className="flex items-center gap-2 mb-4">
                {item.icon}
                <span className="font-mono text-xs text-muted uppercase tracking-widest">{item.label}</span>
              </div>
              <h3 className="font-sans font-bold text-xl text-primary mb-3">{item.title}</h3>
              <p className="font-body text-sm text-primary/60 leading-7 mb-6">{item.body}</p>
              <Link
                to={item.href}
                id={`home-teaser-${item.label.toLowerCase().replace(' ', '-')}`}
                className="inline-flex items-center gap-2 font-sans font-semibold text-xs text-muted hover:text-primary uppercase tracking-wider transition-colors"
              >
                {item.cta} <ChevronRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── THE LAB PREVIEW ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-label">The Lab</div>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-primary">5 Apps. Built Different.</h2>
          </div>
          <Link to="/lab" className="btn-ghost py-2 px-4 text-xs hidden md:flex items-center gap-2">
            See All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {APPS.slice(0, 3).map((app, i) => (
            <AppCard key={app.id} app={app} onView={setActiveApp} index={i} />
          ))}
        </div>
        <div className="mt-6 flex justify-center md:hidden">
          <Link to="/lab" className="btn-ghost text-sm">See All Apps <ArrowRight size={14} /></Link>
        </div>
      </section>

      {/* ─── ARTICLES PREVIEW ─────────────────────────────────── */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-label">Startup MBA</div>
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-primary">The Playbook, Serialized.</h2>
            </div>
            <Link to="/articles" id="home-articles-see-all" className="btn-ghost py-2 px-4 text-xs hidden md:flex items-center gap-2">
              All 12 Chapters <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {FEATURED_CHAPTERS.map((chapter, i) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-glass p-6 group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-4xl font-bold text-border-bright">{chapter.number}</span>
                  <span className={`mono-tag ${chapter.tagColor === 'neon' ? 'text-neon border-neon/30 bg-neon/5' : ''}`}>
                    {chapter.tag}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-primary text-lg mb-2 leading-tight">{chapter.title}</h3>
                <p className="font-mono text-xs text-muted mb-3">{chapter.subtitle}</p>
                <p className="font-body text-sm text-primary/60 leading-6 mb-4 line-clamp-3">{chapter.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted">{chapter.readTime}</span>
                  <ChevronRight size={14} className="text-muted group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ───────────────────────────────────────── */}
      <NewsletterCTA />

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue flex items-center justify-center font-sans font-bold text-white text-xs">KG</div>
            <span className="font-mono text-xs text-muted">Kris Greenwald · The Tech Translator</span>
          </div>
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Kris Greenwald. All rights reserved.
          </p>
        </div>
      </footer>

      {activeApp && <AppModal app={activeApp} onClose={() => setActiveApp(null)} />}
    </main>
  )
}
