import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Clock, ChevronRight } from 'lucide-react'
import { CHAPTERS } from '../data/articles'
import startupMbaCover from '../assets/startup_mba_cover.jpg'
import NewsletterCTA from '../components/NewsletterCTA'
import ChapterReader from '../components/ChapterReader'
import Chapter2Reader from '../components/Chapter2Reader'
import Chapter3Reader from '../components/Chapter3Reader'
import Chapter4Reader from '../components/Chapter4Reader'
import Chapter5Reader from '../components/Chapter5Reader'
import Chapter6Reader from '../components/Chapter6Reader'
import Chapter7Reader from '../components/Chapter7Reader'
import Chapter8Reader from '../components/Chapter8Reader'
import Chapter9Reader from '../components/Chapter9Reader'
import Chapter10Reader from '../components/Chapter10Reader'
import Chapter11Reader from '../components/Chapter11Reader'
import Chapter12Reader from '../components/Chapter12Reader'
import Chapter13Reader from '../components/Chapter13Reader'

const INTRO = `Every founder has a moment of doubt. You have an idea—maybe even a prototype—but the questions keep coming: How do I turn this into a business? What model will actually work? How do I scale from zero to something that matters?

I'm Kris Greenwald—founder, Microsoft Product Manager, lawyer, and MBA. This book is the guide I wish I'd had when I started. It's not just theory or Silicon Valley folklore. It's a field manual drawn from the trenches: stories of iconic startups, the pivots they made, and the frameworks that fueled their growth.`

export default function ArticlesPage() {
  const [expandedChapter, setExpandedChapter] = useState(null)
  const [openChapter, setOpenChapter] = useState(null)

  return (
    <main className="min-h-screen bg-base pt-16">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/40 to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full bg-blue opacity-[0.03] blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen size={16} className="text-blue" />
                <span className="section-label mb-0">Startup MBA</span>
              </div>
              <h1 className="font-sans font-bold text-5xl md:text-6xl text-primary mb-6 leading-tight">
                The Startup<br />
                <span className="text-gradient-blue">Playbook.</span>
              </h1>
              <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
                13 chapters. The models and mindsets behind billion-dollar breakouts — translated for founders who want results.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="mono-tag">13 Chapters</div>
                <div className="mono-tag">Free to Read</div>
                <div className="mono-tag">By Kris Greenwald</div>
              </div>
            </div>

            {/* Book cover — real image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex justify-center"
            >
              <motion.img
                src={startupMbaCover}
                alt="The Startup MBA by Kris Greenwald"
                className="w-52 md:w-60 rounded-2xl flex-shrink-0 object-cover cursor-pointer"
                whileHover={{ scale: 1.04, rotate: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.22), -6px 8px 0 rgba(0,0,0,0.1)' }}
                onClick={() => setOpenChapter(1)}
                title="Click to read Chapter 1"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 py-16 border-b border-border">
        <div className="section-label">Introduction</div>
        <h2 className="font-sans font-bold text-2xl text-primary mb-6">From Wireframe to World-Changer</h2>
        {INTRO.split('\n\n').map((para, i) => (
          <p key={i} className="font-body text-base leading-8 mb-5" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>{para}</p>
        ))}
      </section>

      {/* Chapter list */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="section-label">All 13 Chapters</div>
        <div className="space-y-3">
          {CHAPTERS.map((chapter, i) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <div
                className={`card-glass p-5 cursor-pointer transition-all duration-300 ${
                  expandedChapter === chapter.id ? 'border-blue/40' : ''
                }`}
                onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                id={`chapter-${chapter.id}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-2xl font-bold text-border-bright flex-shrink-0 w-8">{chapter.number}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`mono-tag text-xs ${chapter.tagColor === 'neon' ? 'text-neon border-neon/30 bg-neon/5' : ''}`}>
                        {chapter.tag}
                      </span>
                      <span className="font-mono text-xs text-muted">{chapter.subtitle}</span>
                    </div>
                    <h3 className="font-sans font-bold text-primary text-base leading-snug">{chapter.title}</h3>
                    {expandedChapter !== chapter.id && (
                      <p className="font-body text-xs mt-1 line-clamp-1" style={{ color: 'rgb(var(--text-primary) / 0.45)' }}>{chapter.story}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="hidden sm:flex items-center gap-1 text-muted">
                      <Clock size={12} />
                      <span className="font-mono text-xs">{chapter.readTime}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedChapter === chapter.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight size={16} className="text-muted" />
                    </motion.div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedChapter === chapter.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-border overflow-hidden"
                    >
                      <p className="font-body text-sm leading-7 mb-3" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>{chapter.description}</p>
                      <p className="font-mono text-xs text-blue mb-4">{chapter.story}</p>
                      <div className="flex gap-3">
                        {[1,2,3,4,5,6,7,8,9,10,11,12,13].includes(chapter.id) ? (
                          <button
                            id={`read-chapter-${chapter.id}`}
                            onClick={(e) => { e.stopPropagation(); setOpenChapter(chapter.id) }}
                            className="btn-blue py-2 px-4 text-xs"
                          >
                            Read Chapter {chapter.number} →
                          </button>
                        ) : (
                          <button
                            id={`read-chapter-${chapter.id}`}
                            disabled
                            className="btn-ghost py-2 px-4 text-xs opacity-50 cursor-not-allowed"
                          >
                            Coming Soon
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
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

      {/* Chapter Reader overlay */}
      <AnimatePresence>
        {openChapter === 1 && <ChapterReader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(2)} />}
        {openChapter === 2 && <Chapter2Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(3)} />}
        {openChapter === 3 && <Chapter3Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(4)} />}
        {openChapter === 4 && <Chapter4Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(5)} />}
        {openChapter === 5 && <Chapter5Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(6)} />}
        {openChapter === 6 && <Chapter6Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(7)} />}
        {openChapter === 7 && <Chapter7Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(8)} />}
        {openChapter === 8 && <Chapter8Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(9)} />}
        {openChapter === 9 && <Chapter9Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(10)} />}
        {openChapter === 10 && <Chapter10Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(11)} />}
        {openChapter === 11 && <Chapter11Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(12)} />}
        {openChapter === 12 && <Chapter12Reader onClose={() => setOpenChapter(null)} onNavigate={() => setOpenChapter(13)} />}
        {openChapter === 13 && <Chapter13Reader onClose={() => setOpenChapter(null)} />}
      </AnimatePresence>
    </main>
  )
}
