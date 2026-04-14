import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, TrendingUp, RefreshCcw, ShieldCheck } from 'lucide-react'

// ─── Animated counter ──────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#0000FF', decimals = 0 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) setStarted(true)
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let frame = 0
    const totalFrames = 60
    const timer = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(eased * end)
      if (frame >= totalFrames) { setCount(end); clearInterval(timer) }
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

// ─── Pull quote ─────────────────────────────────────────────────────────────────
function PullQuote({ quote, author, color = '#0000FF' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative my-10 pl-6"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>
        "{quote}"
      </p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

// ─── Translator's note ───────────────────────────────────────────────────────────
function TranslatorNote({ note, color = '#0000FF' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-8 rounded-2xl p-5"
      style={{ border: `1px solid ${color}30`, background: `${color}08` }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap size={14} style={{ color }} />
        <span className="font-mono text-xs font-bold tracking-widest uppercase" style={{ color }}>
          Translator's Note
        </span>
      </div>
      <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{note}</p>
    </motion.div>
  )
}

// ─── Company section header ─────────────────────────────────────────────────────
function CompanyHeader({ emoji, name, year, tagline, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-start gap-4 mb-8"
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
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

// ─── Revenue model comparison chart ─────────────────────────────────────────────
function RevenueModelChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6"
      style={{ background: 'var(--color-surface-2)' }}
    >
      <div className="section-label">Revenue Model Comparison</div>
      <h3 className="font-sans font-bold text-primary text-xl mb-2">Same Customer. Radically Different Outcomes.</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">$100 product — one-time sale vs $8.33/month subscription — over 5 years</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-xl p-4 text-center border border-border" style={{ background: 'var(--color-surface-3)' }}>
          <div className="font-mono text-xs text-muted mb-2 uppercase tracking-widest">One-Time Sale</div>
          <div className="font-sans font-black text-3xl text-muted mb-1">$100</div>
          <div className="font-mono text-xs text-muted">Revenue Day 1</div>
          <div className="mt-3 pt-3 border-t border-border">
            <div className="font-mono text-xs text-muted">5-Year Total</div>
            <div className="font-sans font-black text-2xl text-muted">$100</div>
          </div>
        </div>
        <div className="rounded-xl p-4 text-center border" style={{ borderColor: 'rgba(0,0,255,0.3)', background: 'rgba(0,0,255,0.05)' }}>
          <div className="font-mono text-xs text-blue mb-2 uppercase tracking-widest">Subscription</div>
          <div className="font-sans font-black text-3xl text-blue mb-1">$8.33</div>
          <div className="font-mono text-xs text-muted">Revenue Month 1</div>
          <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(0,0,255,0.2)' }}>
            <div className="font-mono text-xs text-muted">5-Year Total</div>
            <div className="font-sans font-black text-2xl text-blue">$500</div>
            <div className="font-mono text-xs text-neon mt-1">5× more revenue</div>
          </div>
        </div>
      </div>

      {/* Animated bars */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-mono text-xs text-muted">One-Time: Lifetime Value</span>
            <span className="font-mono text-xs font-bold text-muted">$100</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
            <motion.div
              className="h-full rounded-full bg-muted"
              initial={{ width: 0 }}
              animate={animated ? { width: '20%' } : { width: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-mono text-xs text-blue">Subscription: 5-Year LTV</span>
            <span className="font-mono text-xs font-bold text-blue">$500</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
            <motion.div
              className="h-full rounded-full bg-blue"
              initial={{ width: 0 }}
              animate={animated ? { width: '100%' } : { width: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        </div>
        <p className="font-mono text-xs text-muted pt-2">
          SaaS companies trade at 5–15× ARR vs. 1–3× for traditional software — same reason.
        </p>
      </div>
    </motion.div>
  )
}

// ─── Spotify freemium funnel ─────────────────────────────────────────────────────
function FreemiumFunnel() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const rows = [
    { label: 'Total Users', value: '602M', pct: 100, color: '#888888' },
    { label: 'Free Tier (ad-supported)', value: '339M', pct: 56, color: '#555555' },
    { label: 'Premium Subscribers', value: '263M', pct: 44, color: '#0000FF' },
  ]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6"
      style={{ background: 'var(--color-surface-2)' }}
    >
      <div className="section-label">The Freemium Funnel — Spotify 2024</div>
      <div className="space-y-4">
        {rows.map((row, i) => (
          <div key={row.label}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-muted">{row.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: row.color }}>{row.value}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div
                className="h-full rounded-full flex items-center justify-end pr-2"
                style={{ background: row.color }}
                initial={{ width: 0 }}
                animate={animated ? { width: `${row.pct}%` } : { width: 0 }}
                transition={{ duration: 1.1, ease: 'easeOut', delay: i * 0.18 }}
              >
                <span className="font-mono text-white text-xs font-bold leading-none">{row.pct}%</span>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-5 leading-5">
        Industry avg free→paid conversion: 2–5% · Spotify: 44% · That's the product quality gap.
      </p>
    </motion.div>
  )
}

// ─── Dollar Shave timeline ───────────────────────────────────────────────────────
function DSCTimeline() {
  const events = [
    { time: 'Day 0', stat: '$4,500', label: 'Total video production budget. Shot in one day.', color: '#FF6B35' },
    { time: '48 Hours', stat: '12,000+', label: 'Orders flooded in. Website crashed. Servers down.', color: '#FF6B35' },
    { time: 'Week 1', stat: '∞ notes', label: 'Team packed boxes by hand, wrote personal apology notes for delays.', color: '#FF8C35' },
    { time: '4 Years', stat: '$1,000,000,000', label: 'Unilever acquisition. 222,222× return on video investment.', color: '#4ADE80' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-8"
    >
      <div className="section-label">The DSC Timeline</div>
      <div className="relative pl-12">
        {/* Vertical line */}
        <div className="absolute left-4 top-4 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />

        <div className="space-y-5">
          {events.map((event, i) => (
            <motion.div
              key={event.time}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Dot */}
              <div
                className="absolute -left-9 w-3.5 h-3.5 rounded-full border-2 mt-4"
                style={{ background: event.color, borderColor: 'var(--color-base)' }}
              />
              <div className="rounded-xl border border-border p-4 flex items-center gap-4" style={{ background: 'var(--color-surface)' }}>
                <div className="flex-1">
                  <div className="font-mono text-xs text-muted mb-0.5">{event.time}</div>
                  <p className="font-body text-sm leading-5" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>{event.label}</p>
                </div>
                <div className="font-sans font-black text-xl flex-shrink-0 text-right" style={{ color: event.color }}>
                  {event.stat}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Subscription flywheel (CSS-based) ──────────────────────────────────────────
function SubscriptionFlywheel() {
  const steps = [
    { num: '01', label: 'Solve a Real Problem', sub: 'Lead with undeniable value', color: '#0000FF' },
    { num: '02', label: 'Earn Recurring Revenue', sub: 'Monthly commitment = monthly trust', color: '#0055FF' },
    { num: '03', label: 'Invest in the Product', sub: 'Predictable revenue funds R&D', color: '#00AAFF' },
    { num: '04', label: 'Build Deeper Trust', sub: 'Better product → higher retention', color: '#4ADE80' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6"
      style={{ background: 'var(--color-surface-2)' }}
    >
      <div className="section-label">The Subscription Flywheel</div>
      <p className="font-body text-sm text-muted mb-8">The compounding loop that separates subscription companies from everyone else</p>

      <div className="grid grid-cols-2 gap-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl p-4 border border-border"
            style={{ background: 'var(--color-surface)' }}
          >
            <div className="font-mono text-2xl font-bold mb-2" style={{ color: step.color }}>{step.num}</div>
            <div className="font-sans font-bold text-sm text-primary mb-1">{step.label}</div>
            <div className="font-mono text-xs text-muted leading-4">{step.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
            {i < steps.length - 1 && <div className="w-8 h-px" style={{ background: 'var(--color-border-bright)' }} />}
          </div>
        ))}
        <div className="w-8 h-px" style={{ background: 'var(--color-border-bright)' }} />
        <div className="w-3 h-3 rounded-full border-2 border-blue" style={{ borderStyle: 'dashed' }} />
        <span className="font-mono text-xs text-blue ml-1">repeat ∞</span>
      </div>
    </motion.div>
  )
}

// ─── Teaching Section ───────────────────────────────────────────────────────────
function TeachingSection() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))

  const checklistItems = [
    { id: 'value', label: 'Does your product deliver ongoing value every month?' },
    { id: 'delight', label: 'Can you consistently delight customers billing cycle after billing cycle?' },
    { id: 'market', label: 'Is your market large enough to support recurring revenue at scale?' },
    { id: 'churn', label: 'Do you have a clear strategy to reduce churn below 5% monthly?' },
    { id: 'metrics', label: 'Can you track MRR, ARR, LTV, and CAC from day one?' },
  ]

  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* ── Teaching header ──────────────────────────── */}
      <div
        className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,255,0.06) 0%, rgba(204,255,0,0.04) 100%)', border: '1px solid rgba(0,0,255,0.15)' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue flex items-center justify-center" style={{ boxShadow: '0 0 16px rgba(0,0,255,0.3)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs text-blue tracking-widest uppercase">Teaching 1</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Business Models 101</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Every startup begins with an idea, but it's the <strong className="text-primary">business model</strong> — the engine that
          turns ideas into revenue — that determines whether a company becomes a breakout success or
          fades into obscurity. The right model shapes everything: how you acquire customers, deliver
          value, and scale.
        </p>
      </div>

      {/* ── What is a subscription model? ───────────── */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Definition</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-3">What Is a Subscription Model?</h3>
        <p className="font-body text-sm leading-7 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          At its core, the subscription model is simple: customers pay a <strong className="text-primary">recurring fee</strong> (monthly,
          quarterly, or annually) for ongoing access to a product or service — transforming
          unpredictable, one-off sales into steady, compounding revenue.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { term: 'MRR', full: 'Monthly Recurring Revenue', color: '#0000FF', def: 'Revenue you can count on every month. The north star metric for subscription businesses.' },
            { term: 'ARR', full: 'Annual Recurring Revenue', color: '#0055FF', def: 'MRR × 12. Used for valuation, forecasting, and investor conversations.' },
            { term: 'LTV', full: 'Lifetime Value', color: '#00AAFF', def: 'Total revenue from one customer over their full relationship with you.' },
            { term: 'Churn', full: 'Monthly Churn Rate', color: '#FF6B35', def: '% of subscribers who cancel each month. 1% monthly = 11% annual. Never underestimate small numbers.' },
          ].map((item) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-xl p-3 border border-border"
              style={{ background: 'var(--color-surface)' }}
            >
              <div className="font-mono text-lg font-black mb-0.5" style={{ color: item.color }}>{item.term}</div>
              <div className="font-sans text-xs font-semibold text-primary mb-1">{item.full}</div>
              <div className="font-body text-xs leading-4 text-muted">{item.def}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Why Subscription? ────────────────────────── */}
      <div className="mb-8">
        <div className="section-label">Why Subscription?</div>
        <div className="space-y-3">
          {[
            {
              icon: <TrendingUp size={18} className="text-blue" />,
              title: 'Predictable Revenue',
              body: 'Subscriptions create financial stability, making it easier to forecast cash flow and plan for growth. SaaS companies trade at 5–15× ARR vs 1–3× for traditional software — same revenue, radically different valuation.',
              color: '#0000FF',
            },
            {
              icon: <RefreshCcw size={18} style={{ color: '#1DB954' }} />,
              title: 'Built-In Customer Relationships',
              body: 'The model forces you to continuously deliver value. Every renewal is a test of your worth. Unlike one-time sales, you cannot coast — the product must improve or customers leave.',
              color: '#1DB954',
            },
            {
              icon: <ShieldCheck size={18} style={{ color: '#FF6B35' }} />,
              title: 'Faster Product Evolution',
              body: 'Regular feedback from subscribers helps you iterate quickly, improving retention and reducing churn. The subscription model funds itself — more MRR means more investment in the product that drives more MRR.',
              color: '#FF6B35',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 rounded-xl border border-border"
              style={{ background: 'var(--color-surface)' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: `${item.color}12`, border: `1px solid ${item.color}30` }}
              >
                {item.icon}
              </div>
              <div>
                <div className="font-sans font-bold text-sm text-primary mb-1">{item.title}</div>
                <p className="font-body text-xs leading-5 text-muted">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Case Study Quick Recap ────────────────────── */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Case Studies: How the Best Do It</div>
        <div className="space-y-4">
          {[
            {
              emoji: '☁️', name: 'Salesforce', color: '#0000FF',
              insight: 'Subscription as a promise',
              body: "Benioff's relentless customer focus and willingness to own mistakes built trust. The monthly fee became a promise, not just a bill — forcing the team to earn renewal every 30 days.",
            },
            {
              emoji: '🎵', name: 'Spotify', color: '#1DB954',
              insight: 'Aligning all incentives',
              body: 'By offering a freemium tier, Spotify aligned incentives for users, artists, and labels simultaneously. The subscription model funded personalization R&D that made the product worth paying for.',
            },
            {
              emoji: '🪒', name: 'Dollar Shave Club', color: '#FF6B35',
              insight: 'Subscription as belonging',
              body: "Dubin didn't just sell razors — he sold club membership. Monthly surprises, direct engagement, and consistent delight created loyalty that made Unilever pay $1B for a razor company.",
            },
          ].map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl p-4 border border-border flex gap-3"
              style={{ background: 'var(--color-surface)' }}
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{c.emoji}</span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.name}</span>
                  <span className="font-mono text-xs text-muted">·</span>
                  <span className="font-mono text-xs text-muted italic">"{c.insight}"</span>
                </div>
                <p className="font-body text-xs leading-5 text-muted">{c.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Interactive Checklist ─────────────────────── */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Is Subscription Right for Your Startup?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each box if it applies. Be honest — the subscription model only works if all five are true.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{
                background: checked[item.id] ? 'rgba(0,0,255,0.06)' : 'var(--color-surface)',
                borderColor: checked[item.id] ? 'rgba(0,0,255,0.3)' : 'var(--color-border)',
              }}
            >
              <AnimatePresence mode="wait">
                {checked[item.id] ? (
                  <motion.div key="checked" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <CheckCircle2 size={18} className="text-blue flex-shrink-0" />
                  </motion.div>
                ) : (
                  <motion.div key="unchecked" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <Circle size={18} className="text-muted flex-shrink-0" />
                  </motion.div>
                )}
              </AnimatePresence>
              <span
                className="font-body text-sm leading-5"
                style={{ color: checked[item.id] ? 'rgb(var(--text-primary))' : 'rgb(var(--text-primary) / 0.6)' }}
              >
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {allChecked && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl p-4 border text-center"
              style={{ borderColor: 'rgba(204,255,0,0.4)', background: 'rgba(204,255,0,0.08)' }}
            >
              <div className="text-2xl mb-1">🚀</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">You're ready for subscriptions.</div>
              <div className="font-mono text-xs text-muted">Now focus on retention. Churn is the silent killer.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center"
              style={{ background: 'var(--color-surface-3)' }}
            >
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} question{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining
                — the subscription model requires all five to be true.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Lessons from the Field ────────────────────── */}
      <div className="mb-8">
        <div className="section-label">Lessons from the Field</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'Obsess Over Value',
              body: 'The best subscription startups treat every month as a new launch. Sweat the details, respond to feedback, and never take loyalty for granted.',
              color: '#0000FF',
            },
            {
              num: '02',
              title: 'Experiment Relentlessly',
              body: 'Salesforce nearly pivoted to consulting. Spotify tested 30+ pricing models. DSC tried adjacent products. The final form is rarely the first idea.',
              color: '#00AAFF',
            },
            {
              num: '03',
              title: 'Transparency Builds Trust',
              body: "When things go wrong, own it. Benioff's personal calls and Dubin's handwritten apology notes turned crises into loyalty-deepening moments.",
              color: '#4ADE80',
            },
          ].map((l, i) => (
            <motion.div
              key={l.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl p-5 border border-border"
              style={{ background: 'var(--color-surface)' }}
            >
              <div className="font-mono text-3xl font-black mb-3" style={{ color: l.color, opacity: 0.6 }}>{l.num}</div>
              <div className="font-sans font-bold text-sm text-primary mb-2">{l.title}</div>
              <p className="font-body text-xs leading-5 text-muted">{l.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Key Takeaways ─────────────────────────────── */}
      <div
        className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,255,0.06), rgba(0,0,255,0.02))', border: '1px solid rgba(0,0,255,0.18)' }}
      >
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            'The subscription model is more than a billing mechanism \u2014 it\'s a discipline of constant value delivery and relationship-building.',
            'Predictable revenue allows for smarter growth, but only if you can keep customers coming back month after month.',
            'The founders who win treat every subscriber like their first, and every renewal as a referendum on their worth.',
          ].map((point, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-3 items-start"
            >
              <div className="w-5 h-5 rounded-full bg-blue flex-shrink-0 flex items-center justify-center mt-0.5">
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

// ─── Main Chapter Reader ─────────────────────────────────────────────────────────
export default function ChapterReader({ onClose, onNavigate }) {
  const containerRef = useRef()
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleClose = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleEsc = (e) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleEsc)
    }
  }, [handleClose])

  const onScroll = (e) => {
    const el = e.target
    const pct = el.scrollTop / (el.scrollHeight - el.clientHeight)
    setScrollProgress(Math.min(pct, 1))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] flex flex-col"
      style={{ background: 'var(--color-base)' }}
    >
      {/* Reading progress bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 z-10" style={{ background: 'var(--color-border)' }}>
        <motion.div
          className="h-full bg-blue"
          style={{ width: `${scrollProgress * 100}%` }}
          transition={{ type: 'tween', duration: 0.05 }}
        />
      </div>

      {/* Sticky header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button
            onClick={handleClose}
            id="chapter-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs text-blue">Chapter 01</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">The Subscription Revolution</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">18 min read</span>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-surface-3 transition-colors"
              aria-label="Close"
            >
              <X size={16} className="text-muted" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto"
        onScroll={onScroll}
      >
        <article className="max-w-3xl mx-auto px-6 py-16">

          {/* ── CHAPTER HERO ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="section-label">Business Models 101</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              The Subscription<br />Revolution
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Salesforce, Spotify, and Dollar Shave Club turned monthly billing into
              a movement — and made "recurring revenue" the gold standard for startups.
            </p>

            {/* Hero stats */}
            <div
              className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border"
              style={{ background: 'var(--color-surface-2)' }}
            >
              <AnimatedStat end={34} suffix="B ARR" prefix="$" label="Salesforce Today" color="#0000FF" />
              <AnimatedStat end={602} suffix="M" label="Spotify Users" color="#1DB954" />
              <AnimatedStat end={1} suffix="B Exit" prefix="$" label="Dollar Shave Club" color="#CCFF00" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── SALESFORCE ───────────────────────────────────── */}
          <CompanyHeader
            emoji="☁️"
            name="Salesforce"
            year="San Francisco · 1999"
            tagline="The night recurring revenue changed tech forever"
            color="#0000FF"
          />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            It's 2:00 a.m. in San Francisco, 1999. Marc Benioff, a former Oracle executive, sits in a
            cramped apartment hunched over a whiteboard. The world is on the brink of the dot-com bust,
            but Benioff is obsessed with a radical idea: <strong className="text-primary">What if software was delivered
            over the internet, like a utility</strong>, instead of installed on clunky servers? What if companies
            paid a simple monthly fee, and the headaches of upgrades just disappeared?
          </p>

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Benioff's vision would become Salesforce. But in those early days, even his closest friends
            doubted him — in one infamous incident, a bug caused data to vanish for early clients.
            Benioff didn't hide behind PR. He called each customer personally.
          </p>

          <PullQuote
            quote="People laughed. They said, 'No CIO will ever trust their data to the cloud.' Marc just smiled and said, 'They will when it works better than what they have now.'"
            author="Parker Harris, Salesforce Co-Founder"
            color="#0000FF"
          />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            "That honesty built trust," says Harris. <strong className="text-primary">"It made our subscription model
            more than a billing mechanism — it was a promise."</strong> By 2004, Salesforce had gone public.
            Today, its recurring revenue model is emulated by startups worldwide.
          </p>

          {/* Salesforce milestones */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="my-8 rounded-2xl border border-border p-6"
            style={{ background: 'var(--color-surface-2)' }}
          >
            <div className="section-label">Salesforce: The Journey</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { year: '1999', event: 'Benioff writes first line of code in his apartment' },
                { year: '2001', event: 'Survives dot-com bust. Hits 5,000 customers.' },
                { year: '2004', event: 'IPO. First major SaaS company to go public.' },
                { year: '2024', event: '$34B ARR. The model copied by thousands.' },
              ].map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-3 rounded-xl border border-border"
                  style={{ background: 'var(--color-surface)' }}
                >
                  <div className="font-sans font-black text-2xl text-blue mb-2">{m.year}</div>
                  <div className="font-body text-xs leading-5" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>{m.event}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <TranslatorNote
            note="This is what PMs at Microsoft call 'land and expand.' Get in the door with a low-friction, low-cost entry point, prove value monthly, then expand the footprint. The subscription architecture makes expansion the default outcome — not a separate sales motion. Benioff didn't invent this; he was the first to weaponize it at scale in B2B software."
            color="#0000FF"
          />

          {/* Key quote */}
          <PullQuote
            quote="Every month, our customers vote with their wallets. If we forget that, we're done."
            author="Marc Benioff, Salesforce CEO"
            color="#0000FF"
          />

          <div className="border-t border-border my-16" />

          {/* ── REVENUE MODEL CHART ──────────────────────────── */}
          <RevenueModelChart />

          <div className="border-t border-border my-16" />

          {/* ── SPOTIFY ──────────────────────────────────────── */}
          <CompanyHeader
            emoji="🎵"
            name="Spotify"
            year="Stockholm · 2006"
            tagline="Piracy was a distribution problem, not a morality problem"
            color="#1DB954"
          />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In a smoky Stockholm apartment in 2006, Daniel Ek and Martin Lorentzon were wrestling with
            piracy. Napster and Limewire had gutted the music industry. Ek believed{' '}
            <strong className="text-primary">people didn't want to steal music — they just wanted access.</strong>
          </p>

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Convincing record labels was a Herculean task. Ek spent months camped outside label offices,
            sometimes waiting hours for a five-minute meeting.
          </p>

          <PullQuote
            quote="I'd bring pastries, coffee, whatever it took. I was relentless. I knew if we could get even one label, the rest would follow."
            author="Daniel Ek, Spotify CEO"
            color="#1DB954"
          />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Spotify's early growth was fueled by a "secret" invite system that made the service feel
            exclusive. When they finally launched in the U.S., their servers melted. The real magic
            was the subscription model's incentive alignment: "Labels got paid every month, users got
            unlimited music, and we could invest in better recommendations," says Ek. <strong className="text-primary">
            "It was a win-win-win."</strong>
          </p>

          <FreemiumFunnel />

          <TranslatorNote
            note="The freemium model is a user acquisition channel disguised as a product. Spotify's free tier isn't charity — when I evaluated Azure pricing at Microsoft, we called this 'CAC arbitrage': your free product's cost becomes a moat because competitors must spend on ads to acquire what you acquire organically through product quality. Spotify converts at 10× the industry average because the product earns the upgrade — not the sales team."
            color="#1DB954"
          />

          <div className="border-t border-border my-16" />

          {/* ── DOLLAR SHAVE CLUB ────────────────────────────── */}
          <CompanyHeader
            emoji="🪒"
            name="Dollar Shave Club"
            year="Los Angeles · 2012"
            tagline="$4,500 video. $1 billion exit. The math doesn't lie."
            color="#FF6B35"
          />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2012, Michael Dubin, a former improv comic, faced a Goliath: Gillette. Razors were
            overpriced, locked behind plastic cases. <strong className="text-primary">Dubin's solution was simple:
            deliver quality blades by mail for a few bucks a month.</strong> The real breakthrough? A cheeky,
            low-budget video filmed in a warehouse.
          </p>

          <PullQuote
            quote="We spent $4,500 on that video. I wrote the script in a day. We just wanted to make people laugh — and show them there was a better way."
            author="Michael Dubin, Dollar Shave Club Founder"
            color="#FF6B35"
          />

          <DSCTimeline />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            The subscription model was more than convenience — it was about building a relationship.
            "Every month, we had a chance to delight our customers," Dubin said. "We'd slip in goofy
            newsletters, samples, even the occasional pair of socks. <strong className="text-primary">It made people
            feel like part of a club."</strong>
          </p>

          <TranslatorNote
            note="The real PM lesson is unit economics under a subscription model. CAC ≈ $0 (the video's cost amortized over 25M+ views) against an LTV of $48–$84/year creates extraordinary margins. Unilever paid $1B because they were buying a recurring revenue stream with high retention — not a razor company. Same atoms, radically different valuation because the business model architecture changes the math entirely."
            color="#FF6B35"
          />

          <div className="border-t border-border my-16" />

          {/* ── THE FLYWHEEL ─────────────────────────────────── */}
          <SubscriptionFlywheel />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ───────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                {
                  emoji: '☁️', company: 'Salesforce', color: '#0000FF',
                  pivot: 'Nearly became a consulting firm',
                  detail: 'After a disastrous early quarter, the board pushed hard for a pivot to consulting. Benioff refused, doubled down on SaaS, and the rest is history.',
                },
                {
                  emoji: '🎵', company: 'Spotify', color: '#1DB954',
                  pivot: 'Tested 30+ pricing models',
                  detail: 'The free/premium split we know today was the result of iterating through per-song pricing, album bundles, and tiered free usage caps before finding what worked.',
                },
                {
                  emoji: '🪒', company: 'Dollar Shave Club', color: '#FF6B35',
                  pivot: 'Tried razors for women, pets, and deodorant',
                  detail: 'Before the $1B exit, DSC tested at least three other subscription categories. None worked. The discipline to return to their core offering was the real genius.',
                },
              ].map((p, i) => (
                <motion.div
                  key={p.company}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-border p-5 flex gap-4"
                  style={{ background: 'var(--color-surface)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl text-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: `${p.color}15` }}
                  >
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
          <TeachingSection />

          <div className="border-t border-border my-16" />

          {/* ── TAKEAWAY ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 mb-16"
            style={{ background: 'rgba(0,0,255,0.05)', border: '1px solid rgba(0,0,255,0.2)' }}
          >
            <div className="section-label">The Takeaway</div>
            <h2 className="font-sans font-black text-2xl text-primary mb-4">What Every Founder Should Know</h2>
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              The subscription revolution didn't just change how we pay for products — it changed how
              startups build relationships. The founders who win are those who treat every subscriber
              like their first, and every month like a new launch.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🔄', title: 'Revenue is a relationship', body: 'Every renewal is a referendum on your worth. Design as if customers can leave tomorrow.' },
                { icon: '🎯', title: 'Align all incentives', body: "When customers win month-over-month, you win. Bake this into the product, not just the pitch." },
                { icon: '📈', title: 'Compounding beats spikes', body: 'Predictable $8/month beats one-time $100 every time. The math compounds over customer lifetime.' },
              ].map((t) => (
                <div
                  key={t.title}
                  className="rounded-xl p-4 border"
                  style={{ borderColor: 'rgba(0,0,255,0.2)', background: 'rgba(0,0,255,0.04)' }}
                >
                  <div className="text-2xl mb-3">{t.icon}</div>
                  <div className="font-sans font-bold text-sm text-primary mb-1">{t.title}</div>
                  <div className="font-body text-xs leading-5 text-muted">{t.body}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── NEXT CHAPTER ─────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
            <button onClick={handleClose} className="btn-ghost text-sm">
              <ArrowLeft size={14} /> Back to All Chapters
            </button>
            <div className="text-center sm:text-right">
              <div className="font-mono text-xs text-muted mb-1">Up Next</div>
              {onNavigate ? (
                <button
                  onClick={onNavigate}
                  className="font-sans font-bold text-sm text-blue hover:underline transition-all"
                >
                  Chapter 02: The Marketplace Model →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 02: The Marketplace Model →</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Airbnb, Etsy &amp; Instacart</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
