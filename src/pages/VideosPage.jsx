import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Eye, Filter } from 'lucide-react'
import { VIDEOS } from '../data/videos'
import NewsletterCTA from '../components/NewsletterCTA'

const FILTERS = ['All', 'Startup Playbook', 'News Translator']

const SERIES_STYLES = {
  'Startup Playbook': { color: 'text-blue', bg: 'bg-blue/10 border-blue/30' },
  'News Translator': { color: 'text-neon', bg: 'bg-neon/10 border-neon/30' },
}

export default function VideosPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? VIDEOS : VIDEOS.filter((v) => v.series === activeFilter)

  return (
    <main className="min-h-screen bg-base pt-16">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[300px] rounded-full bg-blue opacity-[0.04] blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-6">
              <Play size={16} className="text-primary" />
              <span className="section-label mb-0">Videos</span>
            </div>
            <h1 className="font-sans font-bold text-5xl md:text-6xl text-primary mb-6 leading-tight">
              Watch the<br />
              <span className="text-gradient-blue">Playbook.</span>
            </h1>
            <p className="font-body text-lg text-primary/60 max-w-xl leading-8">
              Deep-dive startup strategy breakdowns and daily "News Translator" shorts — Big Tech headlines decoded for founders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-16 z-30 glass-nav border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
          <Filter size={14} className="text-muted flex-shrink-0" />
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f}
                id={`filter-${f.toLowerCase().replace(' ', '-')}`}
                onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200 ${
                  activeFilter === f
                    ? 'bg-blue text-white shadow-blue-glow'
                    : 'text-muted border border-border hover:border-border-bright hover:text-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-muted ml-auto flex-shrink-0">{filtered.length} videos</span>
        </div>
      </div>

      {/* Video grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((video, i) => {
            const style = SERIES_STYLES[video.series] || SERIES_STYLES['Startup Playbook']
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-glass group cursor-pointer overflow-hidden"
                id={`video-card-${video.id}`}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video flex items-center justify-center overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue/8 to-transparent" />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm"
                    style={{ background: 'rgba(0,0,255,0.15)', border: '1px solid rgba(0,0,255,0.25)' }}
                  >
                    <Play size={18} className="text-blue ml-0.5" fill="currentColor" />
                  </motion.div>
                  {/* Duration badge */}
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded font-mono text-xs text-white" style={{ background: 'rgba(0,0,0,0.7)' }}>
                    {video.duration}
                  </div>
                </div>

                <div className="p-4">
                  <span className={`inline-block text-xs font-mono px-2 py-0.5 rounded border mb-2 ${style.bg} ${style.color}`}>
                    {video.series}
                  </span>
                  <h3 className="font-sans font-semibold text-primary text-sm leading-snug mb-2 line-clamp-2 group-hover:text-blue transition-colors">
                    {video.title}
                  </h3>
                  <p className="font-body text-xs text-primary/50 leading-5 line-clamp-2">{video.description}</p>
                  <div className="mt-3 flex items-center gap-2 text-muted">
                    <Eye size={12} />
                    <span className="font-mono text-xs">{video.views} views</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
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
    </main>
  )
}
