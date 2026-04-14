import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Users, TrendingUp, ShieldCheck } from 'lucide-react'

// ─── Reusable helpers (same API as Chapter 1) ────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#0000FF', decimals = 0 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true) }, { threshold: 0.3 })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [started])
  useEffect(() => {
    if (!started) return
    let frame = 0
    const total = 60
    const timer = setInterval(() => {
      frame++
      const eased = 1 - Math.pow(1 - frame / total, 3)
      setCount(eased * end)
      if (frame >= total) { setCount(end); clearInterval(timer) }
    }, 16)
    return () => clearInterval(timer)
  }, [started, end])
  return (
    <div ref={ref} className="text-center">
      <div className="font-sans font-black text-3xl md:text-4xl leading-none mb-1" style={{ color }}>
        {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}{suffix}
      </div>
      <div className="font-mono text-xs text-muted uppercase tracking-widest leading-4">{label}</div>
    </div>
  )
}

function PullQuote({ quote, author, color = '#0000FF' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#0000FF' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl p-5" style={{ border: `1px solid ${color}30`, background: `${color}08` }}>
      <div className="flex items-center gap-2 mb-3">
        <Zap size={14} style={{ color }} />
        <span className="font-mono text-xs font-bold tracking-widest uppercase" style={{ color }}>Translator's Note</span>
      </div>
      <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{note}</p>
    </motion.div>
  )
}

function CompanyHeader({ emoji, name, year, tagline, color }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-start gap-4 mb-8">
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
        {emoji}
      </div>
      <div>
        <div className="font-mono text-xs text-muted mb-1">{year}</div>
        <h2 className="font-sans font-black text-3xl text-primary leading-none">{name}</h2>
        <p className="font-body text-sm mt-2" style={{ color: 'rgb(var(--text-primary) / 0.55)' }}>{tagline}</p>
      </div>
    </motion.div>
  )
}

// ─── Airbnb Trust Ladder ─────────────────────────────────────────────────────────
function TrustLadder() {
  const steps = [
    { step: '01', label: 'List Your Space', detail: 'Lower friction than any hotel contract', color: '#FF5A5F' },
    { step: '02', label: 'Verified Identity', detail: 'Government ID + Facebook connect', color: '#FF7070' },
    { step: '03', label: 'First Booking', detail: 'Secure payment held until check-in', color: '#FF8C5E' },
    { step: '04', label: 'Review System', detail: 'Two-way reviews create accountability', color: '#FFA947' },
    { step: '05', label: '$1M Host Guarantee', detail: 'Turned a PR crisis into a trust engine', color: '#4ADE80' },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Airbnb's Trust Ladder</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">Trust is earned in drops and lost in buckets. Every feature Airbnb built was a rung.</p>
      <div className="space-y-3">
        {steps.map((s, i) => (
          <motion.div key={s.step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
            <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center font-mono text-xs font-bold text-white"
              style={{ background: s.color }}>{s.step}</div>
            <div className="flex-1">
              <div className="font-sans font-bold text-sm text-primary">{s.label}</div>
              <div className="font-mono text-xs text-muted">{s.detail}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Photography pivot stat card ─────────────────────────────────────────────────
function PhotographyPivot() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Photography Pivot</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">One Insight. Double the Bookings.</h3>
      <p className="font-body text-xs text-muted mb-6">Chesky and Gebbia rented a camera, visited every NYC host, and took professional photos themselves.</p>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl p-4 text-center border border-border" style={{ background: 'var(--color-surface-3)' }}>
          <div className="font-mono text-xs text-muted mb-2">Before</div>
          <div className="font-sans font-black text-3xl text-muted mb-1">Blurry</div>
          <div className="font-mono text-xs text-muted">Dark, uninviting photos</div>
        </div>
        <div className="rounded-xl p-4 text-center border" style={{ borderColor: 'rgba(255,90,95,0.4)', background: 'rgba(255,90,95,0.06)' }}>
          <div className="font-mono text-xs mb-2" style={{ color: '#FF5A5F' }}>After</div>
          <div className="font-sans font-black text-3xl mb-1" style={{ color: '#FF5A5F' }}>2×</div>
          <div className="font-mono text-xs text-muted">Bookings within one week</div>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-xs text-muted">Amateur listings: conversion rate</span>
            <span className="font-mono text-xs font-bold text-muted">Baseline</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
            <motion.div className="h-full rounded-full bg-muted" initial={{ width: 0 }}
              animate={animated ? { width: '35%' } : { width: 0 }} transition={{ duration: 1, delay: 0.1 }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-xs font-bold" style={{ color: '#FF5A5F' }}>Professional photos: conversion rate</span>
            <span className="font-mono text-xs font-bold" style={{ color: '#FF5A5F' }}>2× baseline</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
            <motion.div className="h-full rounded-full" style={{ background: '#FF5A5F' }} initial={{ width: 0 }}
              animate={animated ? { width: '70%' } : { width: 0 }} transition={{ duration: 1.2, delay: 0.3 }} />
          </div>
        </div>
      </div>
      <p className="font-mono text-xs text-muted mt-4">Eventually scaled to 2,000+ freelance photographers in 13 countries.</p>
    </motion.div>
  )
}

// ─── Etsy Seller Growth ───────────────────────────────────────────────────────────
function EtsyGrowthChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])
  const data = [
    { year: '2005', sellers: 1, pct: 1 },
    { year: '2007', sellers: 100, pct: 6 },
    { year: '2010', sellers: 400, pct: 25 },
    { year: '2013', sellers: 830, pct: 56 },
    { year: '2015', sellers: 1500, pct: 100 },
  ]
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Etsy Active Sellers Growth</div>
      <p className="font-body text-xs text-muted mb-6">"Quit Your Day Job" turned a blog series into a movement. Thousands opened shops after reading it.</p>
      <div className="space-y-3">
        {data.map((row, i) => (
          <div key={row.year}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-muted">{row.year}</span>
              <span className="font-mono text-xs font-bold" style={{ color: '#F1641E' }}>{row.sellers.toLocaleString()}K sellers</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: '#F1641E' }} initial={{ width: 0 }}
                animate={animated ? { width: `${row.pct}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Instacart Shadow Store + COVID Timeline ──────────────────────────────────────
function InstacartTimeline() {
  const events = [
    { time: '2011', stat: '20th', label: 'Mehta\'s 20th startup attempt. The others all failed.', color: '#43B02A' },
    { time: '2 weeks', stat: 'MVP', label: 'Built the first working version in two weeks. Demoed with a 6-pack of beer.', color: '#43B02A' },
    { time: '2012', stat: 'Shadow', label: '"Shadow store" hack: shoppers went in as regular customers. No retailer contracts needed.', color: '#6CC04A' },
    { time: '2020', stat: '4×', label: 'COVID hit. Order volume quadrupled overnight. Onboarded tens of thousands of new shoppers.', color: '#4ADE80' },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="my-8">
      <div className="section-label">Instacart: From Idea to Essential</div>
      <div className="relative pl-12">
        <div className="absolute left-4 top-4 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
        <div className="space-y-5">
          {events.map((ev, i) => (
            <motion.div key={ev.time} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <div className="absolute -left-9 w-3.5 h-3.5 rounded-full border-2 mt-4"
                style={{ background: ev.color, borderColor: 'var(--color-base)' }} />
              <div className="rounded-xl border border-border p-4 flex items-center gap-4" style={{ background: 'var(--color-surface)' }}>
                <div className="flex-1">
                  <div className="font-mono text-xs text-muted mb-0.5">{ev.time}</div>
                  <p className="font-body text-sm leading-5" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>{ev.label}</p>
                </div>
                <div className="font-sans font-black text-xl flex-shrink-0 text-right" style={{ color: ev.color }}>{ev.stat}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Two-Sided Market diagram ──────────────────────────────────────────────────────
function TwoSidedMarket() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const companies = [
    { name: 'Airbnb', supply: 'Hosts', demand: 'Travelers', color: '#FF5A5F' },
    { name: 'Etsy', supply: 'Sellers / Artisans', demand: 'Buyers', color: '#F1641E' },
    { name: 'Instacart', supply: 'Shoppers', demand: 'Customers', color: '#43B02A' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Two-Sided Market</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">Every marketplace must solve for both sides simultaneously. Ignore one and the other disappears.</p>
      <div className="space-y-4">
        {companies.map((c, i) => (
          <motion.div key={c.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3">
            <div className="w-20 text-right">
              <div className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.supply}</div>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <motion.div className="flex-1 h-0.5 rounded-full" style={{ background: c.color }}
                initial={{ scaleX: 0 }} animate={animated ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }} />
              <div className="rounded-lg px-3 py-1.5 border flex-shrink-0" style={{ background: `${c.color}12`, borderColor: `${c.color}40` }}>
                <span className="font-sans font-bold text-xs text-primary">{c.name}</span>
              </div>
              <motion.div className="flex-1 h-0.5 rounded-full" style={{ background: c.color }}
                initial={{ scaleX: 0 }} animate={animated ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.1 }} />
            </div>
            <div className="w-20">
              <div className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.demand}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-5">The challenge: you need supply to attract demand, and demand to attract supply. This is the cold start problem.</p>
    </motion.div>
  )
}

// ─── Teaching 2: TAM / SAM / SOM funnel ──────────────────────────────────────────
function MarketSizingFunnel() {
  const [animated, setAnimated] = useState(false)
  const [activeCompany, setActiveCompany] = useState('airbnb')
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = {
    airbnb: {
      label: 'Airbnb',
      color: '#FF5A5F',
      tam: { label: 'Global Travel & Hospitality', value: '$1.9T', pct: 100 },
      sam: { label: 'Short-term vacation rentals', value: '$200B', pct: 55 },
      som: { label: 'Urban travelers in 10 cities, willing to stay with strangers', value: '$500M', pct: 20 },
    },
    etsy: {
      label: 'Etsy',
      color: '#F1641E',
      tam: { label: 'All global retail', value: '$26T', pct: 100 },
      sam: { label: 'Handmade, vintage & craft goods', value: '$100B', pct: 55 },
      som: { label: 'Online craft buyers who value maker stories', value: '$1B', pct: 20 },
    },
    instacart: {
      label: 'Instacart',
      color: '#43B02A',
      tam: { label: 'U.S. grocery market', value: '$1T', pct: 100 },
      sam: { label: 'Grocery delivery addressable market', value: '$50B', pct: 55 },
      som: { label: 'Tech-savvy urbanites in SF needing fast delivery', value: '$10M', pct: 20 },
    },
  }

  const co = data[activeCompany]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">TAM / SAM / SOM — Interactive</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Start Big, Think Small</h3>
      <p className="font-body text-xs text-muted mb-5 leading-5">Every billion-dollar company started with a tiny SOM. Select a company to see how they defined their market.</p>

      {/* Company selector */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {Object.entries(data).map(([key, val]) => (
          <button key={key} onClick={() => setActiveCompany(key)}
            className="px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: activeCompany === key ? val.color : 'var(--color-surface)',
              borderColor: activeCompany === key ? val.color : 'var(--color-border)',
              color: activeCompany === key ? '#fff' : 'rgb(var(--text-primary) / 0.6)',
            }}>{val.label}</button>
        ))}
      </div>

      {/* Funnel bars */}
      <div className="space-y-4">
        {[
          { key: 'tam', abbr: 'TAM', full: 'Total Addressable Market', desc: co.tam.label },
          { key: 'sam', abbr: 'SAM', full: 'Serviceable Available Market', desc: co.sam.label },
          { key: 'som', abbr: 'SOM', full: 'Serviceable Obtainable Market', desc: co.som.label },
        ].map((row, i) => {
          const item = co[row.key]
          return (
            <motion.div key={row.key} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
              <div className="flex items-center justify-between mb-1.5 flex-wrap gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black" style={{ color: co.color }}>{row.abbr}</span>
                  <span className="font-mono text-xs text-muted">{row.full}</span>
                </div>
                <span className="font-mono text-xs font-bold" style={{ color: co.color }}>{item.value}</span>
              </div>
              <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
                <motion.div className="h-full rounded-full flex items-center justify-end pr-2"
                  style={{ background: co.color }}
                  key={`${activeCompany}-${row.key}`}
                  initial={{ width: 0 }}
                  animate={animated ? { width: `${item.pct}%` } : { width: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.12 }}
                />
              </div>
              <p className="font-body text-xs text-muted mt-1 leading-4 italic">"{row.desc}"</p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

// ─── Cold Start Problem visual ────────────────────────────────────────────────────
function ColdStartProblem() {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Cold Start Problem</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">You need supply to attract demand, and demand to attract supply. Every marketplace has to crack this chicken-and-egg problem.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            emoji: '🏠', company: 'Airbnb', color: '#FF5A5F',
            problem: 'No hosts = no travelers.\nNo travelers = no hosts.',
            solution: 'Founders manually recruited hosts in NYC, took professional photos themselves, and used conferences to force-seed demand.',
          },
          {
            emoji: '🧶', company: 'Etsy', color: '#F1641E',
            problem: 'No sellers = no buyers.\nNo buyers = no sellers.',
            solution: 'Founders personally welcomed every new seller, attended craft fairs, and wrote to crafters on existing forums.',
          },
          {
            emoji: '🛒', company: 'Instacart', color: '#43B02A',
            problem: 'No shoppers = no orders.\nNo orders = no shoppers.',
            solution: '"Shadow store" hack: used real grocery stores as supply without contracts. Demand was proven first, supply scaled later.',
          },
        ].map((item, i) => (
          <motion.div key={item.company} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{item.emoji}</span>
              <span className="font-mono text-xs font-bold" style={{ color: item.color }}>{item.company}</span>
            </div>
            <div className="rounded-lg p-3 mb-3" style={{ background: `${item.color}10`, border: `1px solid ${item.color}25` }}>
              <div className="font-mono text-xs text-muted leading-5 whitespace-pre-line">{item.problem}</div>
            </div>
            <div className="font-mono text-xs mb-1.5" style={{ color: item.color }}>The Hack:</div>
            <p className="font-body text-xs leading-5 text-muted">{item.solution}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 2: full section ──────────────────────────────────────────────────────
function TeachingSection2() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'pain', label: 'Is there a real, painful problem on BOTH sides of your market?' },
    { id: 'chicken', label: 'Do you have a creative plan to solve the cold start problem?' },
    { id: 'som', label: 'Can you define a focused SOM (one city, one category, one community)?' },
    { id: 'trust', label: 'How will you build trust between strangers or unknown parties?' },
    { id: 'loop', label: 'Is there a network effect — does the platform get better with more users?' },
  ]

  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(255,90,95,0.06) 0%, rgba(241,100,30,0.04) 100%)', border: '1px solid rgba(255,90,95,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#FF5A5F', boxShadow: '0 0 16px rgba(255,90,95,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#FF5A5F' }}>Teaching 2</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Market Sizing & Validation</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Marketplaces are among the most powerful — and complex — business models in the startup world.
          Before you build the next Airbnb, you must answer two critical questions:{' '}
          <strong className="text-primary">Is there a real market for this idea?</strong> And{' '}
          <strong className="text-primary">can you validate it without burning your runway?</strong>
        </p>
      </div>

      {/* TAM/SAM/SOM */}
      <MarketSizingFunnel />

      {/* 4-Step Validation */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Market Validation: 4 Steps</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-6">Proving People Want What You're Building</h3>
        <div className="space-y-4">
          {[
            {
              num: '01', color: '#FF5A5F', title: 'Start Small, Learn Fast',
              body: "Don't try to boil the ocean. Airbnb launched at one convention. Instacart started in one neighborhood. Pick the smallest slice of your SOM and win it completely.",
              example: 'Airbnb → DNC 2008 | Instacart → SF Mission District',
            },
            {
              num: '02', color: '#FF7A30', title: 'Talk to Real Users',
              body: "Etsy's founders personally welcomed every new seller and learned from them. Early feedback revealed community and storytelling mattered as much as sales infrastructure.",
              example: 'Etsy → craft fair seller interviews | Airbnb → NYC host home visits',
            },
            {
              num: '03', color: '#F1641E', title: 'Prototype & Iterate',
              body: "Airbnb's photography pivot doubled bookings in a week. Instacart's shadow store hack delivered groceries before a single retailer contract was signed.",
              example: 'Airbnb → rented a camera | Instacart → shopped as a regular customer',
            },
            {
              num: '04', color: '#4ADE80', title: 'Solve for Trust & Community',
              body: "Every successful marketplace must solve the trust deficit between strangers. Airbnb used guarantees. Etsy built forums. Instacart added transparent tipping. Trust is the product.",
              example: 'Airbnb → $1M guarantee | Etsy → seller forums | Instacart → tip transparency',
            },
          ].map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
              <div className="font-mono text-3xl font-black flex-shrink-0 leading-none" style={{ color: step.color, opacity: 0.7 }}>{step.num}</div>
              <div className="flex-1">
                <div className="font-sans font-bold text-sm text-primary mb-1">{step.title}</div>
                <p className="font-body text-xs leading-5 text-muted mb-2">{step.body}</p>
                <div className="font-mono text-xs px-2 py-1 rounded inline-block" style={{ color: step.color, background: `${step.color}10`, border: `1px solid ${step.color}25` }}>
                  {step.example}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cold Start */}
      <ColdStartProblem />

      {/* Interactive Checklist */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Is Your Marketplace Ready to Build?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">Check each box honestly. Marketplaces require all five to have genuine traction potential.</p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{
                background: checked[item.id] ? 'rgba(255,90,95,0.06)' : 'var(--color-surface)',
                borderColor: checked[item.id] ? 'rgba(255,90,95,0.35)' : 'var(--color-border)',
              }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <CheckCircle2 size={18} style={{ color: '#FF5A5F' }} className="flex-shrink-0" />
                    </motion.div>
                  : <motion.div key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Circle size={18} className="text-muted flex-shrink-0" />
                    </motion.div>
                }
              </AnimatePresence>
              <span className="font-body text-sm leading-5"
                style={{ color: checked[item.id] ? 'rgb(var(--text-primary))' : 'rgb(var(--text-primary) / 0.6)' }}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {allChecked && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="rounded-xl p-4 border text-center" style={{ borderColor: 'rgba(204,255,0,0.4)', background: 'rgba(204,255,0,0.08)' }}>
              <div className="text-2xl mb-1">🌐</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your marketplace has potential.</div>
              <div className="font-mono text-xs text-muted">Now go solve the cold start problem. Start in one city, one category, one community.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} question{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining
                — marketplaces require all five to avoid the cold start trap.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lessons from the Field */}
      <div className="mb-8">
        <div className="section-label">Lessons from the Field</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { num: '01', color: '#FF5A5F', title: 'Be Scrappy', body: "Airbnb's cereal hustle and Instacart's shadow store hack show that creativity beats perfection in the early days. Get to market, then optimize." },
            { num: '02', color: '#F1641E', title: 'Listen Obsessively', body: "Etsy didn't just build a platform — they built a movement by deeply listening to their sellers. Your first users will tell you what to build next." },
            { num: '03', color: '#4ADE80', title: 'Iterate Relentlessly', body: "Airbnb's photo program, Etsy's handmade debate, Instacart's tipping system — all came from listening, learning, and adapting to real user behavior." },
          ].map((l, i) => (
            <motion.div key={l.num} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-xl p-5 border border-border" style={{ background: 'var(--color-surface)' }}>
              <div className="font-mono text-3xl font-black mb-3" style={{ color: l.color, opacity: 0.6 }}>{l.num}</div>
              <div className="font-sans font-bold text-sm text-primary mb-2">{l.title}</div>
              <p className="font-body text-xs leading-5 text-muted">{l.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(255,90,95,0.06), rgba(255,90,95,0.02))', border: '1px solid rgba(255,90,95,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            'Marketplaces succeed by solving real problems for real people — on both sides of the market simultaneously.',
            'Start with a focused SOM, validate with real users, and expand only when you have proof of traction.',
            'Trust, community, and creative problem-solving are your greatest assets when the cold start problem threatens to kill your idea.',
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#FF5A5F' }}>
                <span className="text-white font-mono text-xs font-bold">{i + 1}</span>
              </div>
              <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.75)' }}>{point}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── Main Chapter 2 Reader ───────────────────────────────────────────────────────
export default function Chapter2Reader({ onClose, onNavigate }) {
  const containerRef = useRef()
  const [scrollProgress, setScrollProgress] = useState(0)
  const handleClose = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const esc = (e) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', esc) }
  }, [handleClose])

  const onScroll = (e) => {
    const el = e.target
    setScrollProgress(Math.min(el.scrollTop / (el.scrollHeight - el.clientHeight), 1))
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }} className="fixed inset-0 z-[200] flex flex-col"
      style={{ background: 'var(--color-base)' }}>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 z-10" style={{ background: 'var(--color-border)' }}>
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#FF5A5F' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      {/* Header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch2-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#FF5A5F' }}>Chapter 02</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">The Marketplace Model</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">22 min read</span>
            <button onClick={handleClose} className="p-2 rounded-full hover:bg-surface-3 transition-colors" aria-label="Close">
              <X size={16} className="text-muted" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div ref={containerRef} className="flex-1 overflow-y-auto" onScroll={onScroll}>
        <article className="max-w-3xl mx-auto px-6 py-16">

          {/* ── HERO ──────────────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <div className="section-label">Marketplace Models</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              The Marketplace<br />Model
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Airbnb, Etsy, and Instacart built billion-dollar platforms by connecting
              people in ways no one thought possible — and the trust systems that made it work.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={4} suffix="M+" label="Airbnb Hosts" color="#FF5A5F" />
              <AnimatedStat end={90} suffix="M+" label="Etsy Active Buyers" color="#F1641E" />
              <AnimatedStat end={4} suffix="× surge" label="Instacart COVID" color="#43B02A" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── AIRBNB ────────────────────────────────────────── */}
          <CompanyHeader emoji="🏠" name="Airbnb" year="San Francisco · 2008"
            tagline="Who would let a stranger sleep in their home? Millions." color="#FF5A5F" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In the fall of 2008, Brian Chesky and Joe Gebbia sat in their tiny San Francisco apartment,
            staring at a mountain of unsold cereal boxes. The "Obama O's" and "Cap'n McCain" boxes —
            hand-glued, filled with generic cereal, and sold as political memorabilia — were a desperate
            attempt to keep their fledgling startup afloat. The idea was wild, but it worked:{' '}
            <strong className="text-primary">they raised $30,000, just enough to keep Airbnb alive.</strong>
          </p>

          <PullQuote quote="People thought we were crazy. Who would let a stranger sleep in their home? Who would actually pay for that?"
            author="Brian Chesky, Airbnb CEO" color="#FF5A5F" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            The real story of Airbnb's rise isn't about cereal — it's about trust, creativity, and the power
            of a marketplace that nobody believed would work. At their DNC launch: only three guests booked,
            and two of them were the founders themselves.
          </p>

          <PhotographyPivot />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Airbnb's true innovation wasn't just a website — it was a system for building trust between
            strangers. Verified IDs, reviews, secure payments, and a $1 million host guarantee all emerged
            from painful lessons. In one early incident, a host's apartment was trashed. Instead of hiding
            the problem, Chesky wrote a public apology and launched the guarantee program.
          </p>

          <PullQuote quote="Trust is earned in drops and lost in buckets."
            author="Brian Chesky, Airbnb CEO" color="#FF5A5F" />

          <TrustLadder />

          <TranslatorNote color="#FF5A5F"
            note="At Microsoft, we spent enormous resources building 'trust layers' into enterprise software — SSO, compliance certifications, SOC2. Airbnb had to invent consumer-grade trust from scratch with no budget. The photography pivot is one of the most underrated PM insights in startup history: the product wasn't the website, it was the photos. Changing the photos changed the conversion rate. Airbnb's real product was trust, and every feature was a trust mechanism in disguise." />

          <div className="border-t border-border my-16" />

          {/* ── ETSY ──────────────────────────────────────────── */}
          <CompanyHeader emoji="🧶" name="Etsy" year="Brooklyn · 2005"
            tagline="The internet's handmade heartbeat — and a movement for makers" color="#F1641E" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Rob Kalin was a struggling furniture maker in Brooklyn when he realized the web had no good
            place for artisans to sell their work. eBay was too noisy, Amazon too impersonal. In 2005,
            he and two friends launched Etsy from a cramped apartment, coding late into the night and{' '}
            <strong className="text-primary">recruiting sellers one by one.</strong>
          </p>

          <PullQuote quote="We wanted to build a community, not just a marketplace. It was about giving artists a voice."
            author="Rob Kalin, Etsy Founder" color="#F1641E" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Etsy's early days were scrappy. The founders personally welcomed every new seller, hosted forums,
            and mailed handwritten thank-you notes. The real secret was empowering sellers to tell their
            stories — listing pages featured artist bios, process photos, and direct messaging. Buyers felt
            like they were supporting real people, not faceless vendors.
          </p>

          <EtsyGrowthChart />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2013, as Etsy grew, a hard debate emerged: allow manufactured goods? The platform made the
            tough call to allow small-scale manufacturers so long as sellers remained involved in design.
            Divisive — but it allowed Etsy to scale while maintaining its soul.
          </p>

          <TranslatorNote color="#F1641E"
            note="Etsy solved a classic marketplace problem that I saw repeatedly in Microsoft's platform products: the 'empty shelf' problem. When you launch, you have no inventory, no social proof, no reviews. Etsy's solution was community — physical meetups, seller forums, handwritten notes. Community costs nothing and creates the social proof that algorithmic recommendations can't replicate. Their 'Quit Your Day Job' series was a content marketing masterstroke that was really just a retention and acquisition tool dressed up as storytelling." />

          <div className="border-t border-border my-16" />

          {/* ── INSTACART ─────────────────────────────────────── */}
          <CompanyHeader emoji="🛒" name="Instacart" year="San Francisco · 2012"
            tagline="The 20th startup. Built in 2 weeks. Became essential." color="#43B02A" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Apoorva Mehta was no stranger to failure. By his own count, Instacart was his 20th startup
            attempt. But this time, he was solving his own problem: getting groceries delivered quickly
            in San Francisco.
          </p>

          <PullQuote quote="I literally built the first version in two weeks. I demoed it by delivering a six-pack of beer to a Y Combinator partner."
            author="Apoorva Mehta, Instacart CEO" color="#43B02A" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Instead of negotiating retailer contracts, Instacart sent shoppers in as regular customers.
            Orders through the app, a personal shopper picked up the items, delivery within hours. This
            <strong className="text-primary"> "shadow store" model</strong> let them scale rapidly without waiting for retailer buy-in.
            When COVID-19 hit, order volume quadrupled overnight.
          </p>

          <InstacartTimeline />

          <TranslatorNote color="#43B02A"
            note="The 'shadow store' hack is one of the greatest examples of 'fake it till you make it' in tech history — in the best sense. Instacart didn't have supply-side partnerships, so they made the demand side the supplier. This is a product strategy principle: when you can't negotiate your way to supply, use your customers as your supply chain. It also shows Mehta's core insight: in the early days, speed of validation beats perfect execution every time. 20 failed startups, then success on a 2-week MVP — that's the iteration playbook in practice." />

          <div className="border-t border-border my-16" />

          {/* ── TWO-SIDED MARKET ──────────────────────────────── */}
          <TwoSidedMarket />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🏠', company: 'Airbnb', color: '#FF5A5F', pivot: 'Nearly rebranded for conferences',
                  detail: 'Airbnb almost became "AirBed & Breakfast for Conferences" before realizing the broader travel market was the real opportunity.' },
                { emoji: '🧶', company: 'Etsy', color: '#F1641E', pivot: 'Tested a "virtual craft fair" video feature',
                  detail: 'The video feature failed — but the insights from it inspired their community events program, which became a key retention driver.' },
                { emoji: '🛒', company: 'Instacart', color: '#43B02A', pivot: 'Piloted a meal kit service',
                  detail: 'Before doubling down on pure grocery delivery, Instacart briefly experimented with meal kits. The unit economics didn\'t work. Narrowing focus was the unlock.' },
              ].map((p, i) => (
                <motion.div key={p.company} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-border p-5 flex gap-4" style={{ background: 'var(--color-surface)' }}>
                  <div className="w-10 h-10 rounded-xl text-xl flex-shrink-0 flex items-center justify-center" style={{ background: `${p.color}15` }}>
                    {p.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-mono text-xs font-bold" style={{ color: p.color }}>{p.company}</span>
                      <span className="font-mono text-xs text-muted">·</span>
                      <span className="font-mono text-xs text-muted">{p.pivot}</span>
                    </div>
                    <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>{p.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="border-t border-border my-16" />

          {/* ── TEACHING SECTION ──────────────────────────────── */}
          <TeachingSection2 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(255,90,95,0.05)', border: '1px solid rgba(255,90,95,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <h2 className="font-sans font-black text-2xl text-primary mb-4">What Every Marketplace Founder Must Understand</h2>
            <PullQuote quote="We're not just in the business of travel. We're in the business of connection."
              author="Brian Chesky, Airbnb CEO" color="#FF5A5F" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              The marketplace model isn't just about transactions — it's about trust, storytelling, and empowering
              people to participate in the economy on their own terms. The startups that win are those that see
              beyond the platform and into the lives they're changing.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🤝', title: 'Trust is the product', body: 'Every feature should earn or reinforce trust between both sides of your market.' },
                { icon: '🌱', title: 'Start focused, scale wide', body: 'Win one city, one category, one community completely before expanding.' },
                { icon: '🔁', title: 'Network effects compound', body: 'More users = better product = more users. Design the flywheel from day one.' },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(255,90,95,0.2)', background: 'rgba(255,90,95,0.04)' }}>
                  <div className="text-2xl mb-3">{t.icon}</div>
                  <div className="font-sans font-bold text-sm text-primary mb-1">{t.title}</div>
                  <div className="font-body text-xs leading-5 text-muted">{t.body}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── NEXT CHAPTER ──────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
            <button onClick={handleClose} className="btn-ghost text-sm"><ArrowLeft size={14} /> Back to All Chapters</button>
            <div className="text-center sm:text-right">
              <div className="font-mono text-xs text-muted mb-1">Up Next</div>
              {onNavigate ? (
                <button onClick={onNavigate} className="font-sans font-bold text-sm text-blue hover:underline transition-all">
                  Chapter 03: The Freemium Model →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 03: The Freemium Model →</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Dropbox, Slack &amp; Canva</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
