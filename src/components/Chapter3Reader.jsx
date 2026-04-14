import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, TrendingUp, Users, Repeat } from 'lucide-react'

// ─── Shared helpers ──────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#0061FE', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#0061FE' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#0061FE' }) {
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

// ─── Dropbox Referral Growth ──────────────────────────────────────────────────────
function DropboxReferralChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const milestones = [
    { label: 'Pre-referral waitlist', value: '5K', pct: 6, color: '#0061FE' },
    { label: 'After referral launch (overnight)', value: '75K', pct: 94, color: '#0061FE' },
    { label: 'Invites sent (18 months)', value: '2.8M', pct: 100, color: '#4ADE80' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Referral Engine</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">One Loop. 15× Growth. Overnight.</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        "Get more space by inviting friends" — simple, effective, and endlessly viral. Both users got extra storage.
      </p>
      <div className="space-y-4 mb-6">
        {milestones.map((row, i) => (
          <div key={row.label}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-muted">{row.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: row.color }}>{row.value}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: row.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${row.pct}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: i * 0.18 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl p-4 text-center border border-border" style={{ background: 'var(--color-surface-3)' }}>
          <div className="font-mono text-xs text-muted mb-1">Cost per acquisition (ads)</div>
          <div className="font-sans font-black text-2xl text-muted">$233–$388</div>
          <div className="font-mono text-xs text-muted">industry avg (2008)</div>
        </div>
        <div className="rounded-xl p-4 text-center border" style={{ borderColor: 'rgba(0,97,254,0.3)', background: 'rgba(0,97,254,0.05)' }}>
          <div className="font-mono text-xs text-blue mb-1">Dropbox referral CAC</div>
          <div className="font-sans font-black text-2xl text-blue">~$0</div>
          <div className="font-mono text-xs text-neon">+ viral coefficient</div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Slack Pivot Timeline ─────────────────────────────────────────────────────────
function SlackPivotTimeline() {
  const events = [
    { time: '2012', stat: 'Glitch', label: 'Butterfly and team build Glitch — a quirky online game. It never finds an audience.', color: '#4A154B' },
    { time: '2012', stat: 'Internal', label: 'The internal messaging tool they built to run Glitch? That part is actually loved.', color: '#6B2278' },
    { time: '2013', stat: 'Pivot', label: 'Team shuts down the game. Pivots entirely to the internal tool: Slack.', color: '#8D2FBE' },
    { time: '2015', stat: '$1B', label: 'Fastest-growing B2B software company ever. $1B valuation in 1.5 years.', color: '#4ADE80' },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="my-8">
      <div className="section-label">From Failed Game to $26B Exit</div>
      <div className="relative pl-12">
        <div className="absolute left-4 top-4 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
        <div className="space-y-5">
          {events.map((ev, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <div className="absolute -left-9 w-3.5 h-3.5 rounded-full border-2 mt-4"
                style={{ background: ev.color, borderColor: 'var(--color-base)' }} />
              <div className="rounded-xl border border-border p-4 flex items-center gap-4" style={{ background: 'var(--color-surface)' }}>
                <div className="flex-1">
                  <div className="font-mono text-xs text-muted mb-0.5">{ev.time}</div>
                  <p className="font-body text-sm leading-5" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>{ev.label}</p>
                </div>
                <div className="font-sans font-black text-xl flex-shrink-0" style={{ color: ev.color }}>{ev.stat}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Bottom-up Growth Diagram ────────────────────────────────────────────────────
function BottomUpGrowth() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const layers = [
    { label: 'Individual employee discovers Slack', width: 20, color: '#4A154B' },
    { label: 'Shares with direct team', width: 45, color: '#6B2278' },
    { label: 'Team adopts without IT approval', width: 68, color: '#8D2FBE' },
    { label: 'Company-wide rollout (paid)', width: 100, color: '#4ADE80' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Bottom-Up Adoption</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Employees as the Sales Team</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Slack spread through organizations organically. By the time IT knew about it, the whole company was hooked.
      </p>
      <div className="space-y-3">
        {layers.map((l, i) => (
          <div key={l.label}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-muted">{l.label}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: l.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${l.width}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.2 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Classic "product-led growth" — the product sells itself bottom-up, IT signs the contract top-down.</p>
    </motion.div>
  )
}

// ─── Canva Invite-Only Scarcity ───────────────────────────────────────────────────
function CanvaGrowth() {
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
      <div className="section-label">Canva's Growth Playbook</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: '🎟️', label: 'Invite-Only Launch',
            body: 'Artificial scarcity made everyone want in. Each user got a handful of invites they "guarded like gold."',
            color: '#00C4CC',
          },
          {
            icon: '📚', label: 'Free Design School',
            body: 'Launched a free online "Design School" teaching visual communication — not just Canva. More love, more loyalty.',
            color: '#00C4CC',
          },
          {
            icon: '🎨', label: 'Templates as Distribution',
            body: 'Every shared Canva design had a "Made with Canva" watermark on the free plan — turning output into advertising.',
            color: '#00C4CC',
          },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="text-2xl mb-3">{item.icon}</div>
            <div className="font-sans font-bold text-sm text-primary mb-1">{item.label}</div>
            <p className="font-body text-xs leading-5 text-muted">{item.body}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border grid grid-cols-3 gap-4 text-center">
        {[
          { val: '2013', label: 'Launch year' },
          { val: '135M', label: 'Monthly active users' },
          { val: '$26B', label: '2021 valuation' },
        ].map((s) => (
          <div key={s.label}>
            <div className="font-sans font-black text-xl mb-0.5" style={{ color: '#00C4CC' }}>{s.val}</div>
            <div className="font-mono text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching: Freemium Funnel ───────────────────────────────────────────────────
function FreemiumFunnel() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const stages = [
    { label: 'Signups (Free Tier)', pct: 100, users: '100%', color: '#0061FE', note: 'Low friction — no risk, no credit card' },
    { label: 'Activated Users', pct: 60, users: '~60%', color: '#2B7FFF', note: 'Experience core value ("aha moment")' },
    { label: 'Power Users (Heavy Usage)', pct: 25, users: '~25%', color: '#5B9FFF', note: 'Hit limits: storage, messages, features' },
    { label: 'Paid Conversions', pct: 5, users: '2–5%', color: '#4ADE80', note: 'Strong enough LTV to fund the free tier' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Freemium Conversion Funnel</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Only 2–5% of free users ever pay — but they subsidize the entire free tier. The math works because LTV is high and CAC is near zero.
      </p>
      <div className="space-y-4">
        {stages.map((s, i) => (
          <div key={s.label}>
            <div className="flex justify-between mb-1.5 flex-wrap gap-1">
              <span className="font-mono text-xs text-muted">{s.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: s.color }}>{s.users}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full flex items-center justify-end pr-2" style={{ background: s.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${s.pct}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: i * 0.18 }}>
                {s.pct >= 20 && <span className="font-mono text-white text-xs font-bold leading-none">{s.pct}%</span>}
              </motion.div>
            </div>
            <p className="font-mono text-xs text-muted mt-1 leading-4 italic">"{s.note}"</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── K-Factor Simulator ───────────────────────────────────────────────────────────
function KFactorSimulator() {
  const [k, setK] = useState(0.5)
  const [animated, setAnimated] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const months = [1, 2, 3, 4, 5, 6]
  const BASE = 100
  const growth = months.map((m) => Math.round(BASE * Math.pow(1 + k, m - 1)))
  const maxVal = growth[growth.length - 1]

  const kLabel = k < 0.3 ? 'Weak — needs paid acquisition' : k < 0.7 ? 'Decent — sustainable growth' : k < 1 ? 'Strong — approaching viral' : '🚀 Viral — exponential growth'
  const kColor = k < 0.3 ? '#888' : k < 0.7 ? '#0061FE' : k < 1 ? '#00AAFF' : '#CCFF00'

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">K-Factor Simulator</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">How Viral Is Your Product?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        K-factor = how many new users each existing user brings in. K {'>'} 1 = viral growth. Drag to simulate.
      </p>

      {/* Slider */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs text-muted">K-Factor</span>
          <span className="font-mono text-sm font-bold" style={{ color: kColor }}>{k.toFixed(1)} — {kLabel}</span>
        </div>
        <input type="range" min="0" max="1.5" step="0.1" value={k}
          onChange={(e) => setK(parseFloat(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(to right, ${kColor} 0%, ${kColor} ${(k / 1.5) * 100}%, var(--color-surface-3) ${(k / 1.5) * 100}%, var(--color-surface-3) 100%)` }}
        />
        <div className="flex justify-between mt-1">
          <span className="font-mono text-xs text-muted">0 (no viral)</span>
          <span className="font-mono text-xs text-muted">1 (viral threshold)</span>
          <span className="font-mono text-xs" style={{ color: '#4ADE80' }}>1.5 (explosive)</span>
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-2 h-28 mb-2">
        {growth.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: kColor }}>
              {val >= 1000 ? `${(val / 1000).toFixed(0)}K` : val}
            </span>
            <motion.div className="w-full rounded-t-md"
              style={{ background: kColor, height: `${Math.round((val / maxVal) * 80)}px` }}
              animate={{ height: `${Math.round((val / maxVal) * 80)}px` }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            />
            <span className="font-mono text-xs text-muted">M{i + 1}</span>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted">Starting with 100 users. After 6 months at K={k.toFixed(1)}: <strong style={{ color: kColor }}>{maxVal.toLocaleString()} users</strong></p>

      {/* Company benchmarks */}
      <div className="mt-5 pt-4 border-t border-border grid grid-cols-3 gap-3">
        {[
          { co: 'Dropbox', k: '~0.5', color: '#0061FE' },
          { co: 'Slack', k: '~0.7', color: '#4A154B' },
          { co: 'Canva', k: '~0.4', color: '#00C4CC' },
        ].map((c) => (
          <div key={c.co} className="text-center">
            <div className="font-mono text-xs font-bold mb-0.5" style={{ color: c.color }}>{c.co}</div>
            <div className="font-mono text-xs text-muted">K ≈ {c.k}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Viral Loop Comparison ────────────────────────────────────────────────────────
function ViralLoops() {
  const loops = [
    {
      company: 'Dropbox', color: '#0061FE', emoji: '📦',
      loop: ['User gets free storage', 'Invites a friend for bonus space', 'Friend signs up & gets free storage', 'Loop repeats'],
      cta: '"Get 500MB for every friend you invite"',
    },
    {
      company: 'Slack', color: '#4A154B', emoji: '💬',
      loop: ['Employee creates a team channel', 'Invites colleagues to the channel', 'Colleagues invite their sub-teams', 'Whole org becomes dependent'],
      cta: '"Your team is on Slack. Don\'t be left out."',
    },
    {
      company: 'Canva', color: '#00C4CC', emoji: '🎨',
      loop: ['User creates a design (free)', '"Made with Canva" watermark on export', 'Viewer clicks watermark', 'Viewer becomes a user'],
      cta: '"Every shared design is a free ad"',
    },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Viral Loops — Side by Side</div>
      <p className="font-body text-xs text-muted mb-6">Each company embedded a different viral mechanism directly into the core product experience.</p>
      <div className="space-y-5">
        {loops.map((l) => (
          <motion.div key={l.company} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{l.emoji}</span>
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>{l.company}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {l.loop.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="rounded-lg px-2 py-1 font-mono text-xs" style={{ background: `${l.color}12`, color: l.color, border: `1px solid ${l.color}25` }}>
                    {step}
                  </div>
                  {i < l.loop.length - 1 && <span className="text-muted font-mono text-xs">→</span>}
                </div>
              ))}
              <span className="text-muted font-mono text-xs">↺</span>
            </div>
            <div className="font-mono text-xs text-muted italic">"{l.cta}"</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 3 Section ───────────────────────────────────────────────────────────
function TeachingSection3() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'loop', label: 'What\'s your viral loop? Can you describe it in one sentence?' },
    { id: 'aha', label: 'Have you identified your "aha moment" — the instant users experience core value?' },
    { id: 'nudge', label: 'Do you have natural upgrade nudges built into the product (usage caps, premium features)?' },
    { id: 'share', label: 'Does using your product naturally encourage users to invite others?' },
    { id: 'measure', label: 'Are you tracking K-factor, activation rate, and conversion funnel from day one?' },
  ]

  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(0,97,254,0.06) 0%, rgba(0,196,204,0.04) 100%)', border: '1px solid rgba(0,97,254,0.18)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0061FE', boxShadow: '0 0 16px rgba(0,97,254,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#0061FE' }}>Teaching 3</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Go-To-Market & Growth</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          You've validated your market and chosen your model. Now comes the real test: how do you get your product
          into the hands of millions — and keep it there? The answer for Dropbox, Slack, and Canva was a masterclass
          in <strong className="text-primary">product-led growth</strong> and <strong className="text-primary">viral loop engineering.</strong>
        </p>
      </div>

      {/* Why Freemium */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Why Give It Away?</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-3">The Freemium Model — Mechanics</h3>
        <p className="font-body text-sm leading-7 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Freemium means offering a basic version for free while charging for premium features. Done right, it
          lowers the barrier to entry, turns your user base into your marketing channel, and builds a funnel
          where product quality — not sales teams — drives conversion.
        </p>
        <div className="space-y-3">
          {[
            { icon: <TrendingUp size={16} className="text-blue" />, color: '#0061FE', title: 'Low Friction Adoption', body: 'No credit card, no risk. Users try before they buy. Dropbox and Slack both grew to millions with zero sales reps.' },
            { icon: <Users size={16} style={{ color: '#4A154B' }} />, color: '#4A154B', title: 'Viral Potential', body: 'The more people use your product, the more valuable it becomes. Sharing files, inviting teams, hosting meetings — use drives more use.' },
            { icon: <Repeat size={16} style={{ color: '#00C4CC' }} />, color: '#00C4CC', title: 'Built-In Upgrade Funnel', body: 'As users grow or need more features, they convert naturally. The product creates the desire to pay — no pushy sales motion required.' },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-4 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
              <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: `${item.color}12`, border: `1px solid ${item.color}30` }}>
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

      {/* Freemium funnel */}
      <FreemiumFunnel />

      {/* K-Factor simulator */}
      <KFactorSimulator />

      {/* Viral loops */}
      <ViralLoops />

      {/* GTM Framework */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Growth Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-6">Building Your Go-To-Market Engine</h3>
        <div className="space-y-4">
          {[
            {
              num: '01', color: '#0061FE', title: 'What\'s Your Viral Loop?',
              body: 'How does each new user bring in more users? Map it out explicitly: User does X → invites Y → Y does X. The loop must be in the product, not a marketing campaign.',
              example: 'Dropbox: share file → friend needs Dropbox → installs → shares → loop',
            },
            {
              num: '02', color: '#2B7FFF', title: 'Where\'s Your "Aha" Moment?',
              body: "The instant users experience core value: sharing a file, sending a message, publishing a design. Everything before this moment is friction. Reduce it ruthlessly.",
              example: 'Slack: "Aha" = first message reply from a teammate. Average: 5 minutes.',
            },
            {
              num: '03', color: '#00C4CC', title: 'How Do You Nudge Upgrades?',
              body: "Usage caps, premium features, team limits — create natural moments where users want to pay. The upgrade should feel like a natural next step, not a sales trick.",
              example: 'Dropbox: full storage alert. Slack: message limit. Canva: premium template lock.',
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

      {/* Interactive checklist */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Is Your Growth Engine Ready?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. Freemium only works when the viral mechanisms live inside the product experience.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(0,97,254,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(0,97,254,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} className="text-blue flex-shrink-0" /></motion.div>
                  : <motion.div key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Circle size={18} className="text-muted flex-shrink-0" /></motion.div>
                }
              </AnimatePresence>
              <span className="font-body text-sm leading-5" style={{ color: checked[item.id] ? 'rgb(var(--text-primary))' : 'rgb(var(--text-primary) / 0.6)' }}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {allChecked && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="rounded-xl p-4 border text-center" style={{ borderColor: 'rgba(204,255,0,0.4)', background: 'rgba(204,255,0,0.08)' }}>
              <div className="text-2xl mb-1">📈</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your growth engine is primed.</div>
              <div className="font-mono text-xs text-muted">Now ship. Every day you wait is a K-factor you're not compounding.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} item{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining
                — viral growth requires all five mechanisms to work together.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lessons */}
      <div className="mb-8">
        <div className="section-label">Lessons from the Field</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { num: '01', color: '#0061FE', title: 'Design for Sharing', body: "Dropbox made sharing effortless. Slack made invites a breeze. Canva's watermark was advertising disguised as design. Build sharing into the core UX." },
            { num: '02', color: '#4A154B', title: 'Measure Your K-Factor', body: 'Track activation rates, conversion funnels, and how many users each user brings in. Double down on what works. Kill what doesn\'t.' },
            { num: '03', color: '#00C4CC', title: 'Community Compounds', body: 'Early adopters are your best marketers. Forums, user groups, webinars — investment in community builds the kind of loyalty no ad spend can buy.' },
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
        style={{ background: 'linear-gradient(135deg, rgba(0,97,254,0.06), rgba(0,97,254,0.02))', border: '1px solid rgba(0,97,254,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Freemium isn't just a pricing strategy — it's a growth engine. The best products turn users into evangelists by making sharing core to the experience.",
            "Viral loops and product-led growth can outpace even the biggest marketing budgets. K-factor is your most important early metric.",
            "The real magic happens when your users do your selling for you — and the product itself is the pitch.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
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

// ─── Main Chapter 3 Reader ────────────────────────────────────────────────────────
export default function Chapter3Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full bg-blue" style={{ width: `${scrollProgress * 100}%` }} transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      {/* Header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch3-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs text-blue">Chapter 03</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Freemium & Viral Growth</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">20 min read</span>
            <button onClick={handleClose} className="p-2 rounded-full hover:bg-surface-3 transition-colors" aria-label="Close">
              <X size={16} className="text-muted" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div ref={containerRef} className="flex-1 overflow-y-auto" onScroll={onScroll}>
        <article className="max-w-3xl mx-auto px-6 py-16">

          {/* ── HERO ──────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <div className="section-label">Freemium & Viral Growth</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Turning Free<br />Into Fortune
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Dropbox, Slack, and Canva built billion-dollar businesses by giving their
              products away — and engineering viral loops that turned users into their best salespeople.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={4} suffix="M users" label="Dropbox by 2010" color="#0061FE" />
              <AnimatedStat end={26} suffix="B exit" prefix="$" label="Slack (Salesforce)" color="#4A154B" />
              <AnimatedStat end={135} suffix="M MAU" label="Canva Today" color="#00C4CC" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── DROPBOX ───────────────────────────────── */}
          <CompanyHeader emoji="📦" name="Dropbox" year="Boston → San Francisco · 2007"
            tagline="A USB drive you never forget. A referral loop you can't stop." color="#0061FE" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2007, Drew Houston kept forgetting his USB drive. On a bus from Boston to New York, he
            started coding a solution — a folder that synced files across every device. But as he built
            Dropbox, Houston realized the real challenge wasn't technical. It was convincing people to trust
            their files to a tiny startup nobody had heard of.
          </p>

          <PullQuote quote="We had a product people loved, but nobody knew we existed. We needed to grow — fast."
            author="Drew Houston, Dropbox CEO" color="#0061FE" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Dropbox's first growth hack was a demo video filled with inside jokes for the tech crowd —
            XKCD references, memes, Houston's dog. It exploded on Hacker News overnight. But the real
            rocket fuel was the referral program: <strong className="text-primary">"Get more space by inviting friends."</strong>{' '}
            Both users got extra storage. 2.8 million invites in 18 months.
          </p>

          <DropboxReferralChart />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Dropbox's onboarding was intentionally frictionless. "We called it the 'do nothing' experience,"
            said co-founder Arash Ferdowsi. "Just install, and it works." As users filled up their free storage,
            they hit a wall — and many happily paid to upgrade. The free plan was a way to <strong className="text-primary">earn trust before asking for money.</strong>
          </p>

          <TranslatorNote color="#0061FE"
            note="Dropbox's referral program is the canonical example of 'product-led growth' before that term existed. At Microsoft, we called it 'extensibility as distribution' — making the product so useful that sharing it is in users' self-interest. The genius of Dropbox's loop: users didn't share because they wanted to help Dropbox grow. They shared because they wanted more storage. The business incentive and the user incentive were perfectly aligned. Every great viral loop has this property." />

          <div className="border-t border-border my-16" />

          {/* ── SLACK ─────────────────────────────────── */}
          <CompanyHeader emoji="💬" name="Slack" year="Vancouver · 2013"
            tagline="The failed game that became the fastest-growing B2B app ever." color="#4A154B" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Stewart Butterfield's team was building a game called Glitch. It flopped. But the internal
            communication tool they'd built to manage the project? That part was a hit.
          </p>

          <PullQuote quote="We realized our chat app was more valuable than the game itself."
            author="Stewart Butterfield, Slack CEO" color="#4A154B" />

          <SlackPivotTimeline />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            From day one, Slack was free for small teams. The product was playful — custom emoji, witty
            loading screens, a mascot named Slackbot. Butterfield kept a "wall of love" — a digital scrapbook
            of delighted user tweets. <strong className="text-primary">"Every feature, every change, we asked: will this make people love us more?"</strong>
          </p>

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Slack's real genius was integrations — Google Drive, Trello, GitHub. "Every integration made
            Slack more useful — and harder to leave," said early engineer Cal Henderson. The viral loop was
            built in: every new team member was a potential Slack user at their next company.
          </p>

          <BottomUpGrowth />

          <TranslatorNote color="#4A154B"
            note="Slack's 'bottom-up' growth model is what Microsoft now calls 'developer-led growth' or 'individual-led enterprise adoption.' The individual employee becomes the Trojan horse. This is why Microsoft Teams was so threatened by Slack — Slack bypassed the IT procurement process entirely by winning over individual contributors first. By the time IT learned about it, removing Slack would have caused a workforce revolt. This is the most effective enterprise sales motion of the past decade, and it requires no sales team." />

          <div className="border-t border-border my-16" />

          {/* ── CANVA ─────────────────────────────────── */}
          <CompanyHeader emoji="🎨" name="Canva" year="Perth, Australia · 2013"
            tagline="Design for the rest of us — and a viral loop hiding in plain sight." color="#00C4CC" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Melanie Perkins was teaching design at university when she saw the pattern: students struggled
            with Photoshop. "They wanted to create beautiful things, but the software got in the way," Perkins
            recalled. With co-founders Cliff Obrecht and Cameron Adams, she set out to build something
            <strong className="text-primary"> radically simple.</strong>
          </p>

          <PullQuote quote="We wanted anyone — teachers, marketers, small business owners — to feel like a designer."
            author="Cameron Adams, Canva Co-founder" color="#00C4CC" />

          <CanvaGrowth />

          <TranslatorNote color="#00C4CC"
            note="Canva's 'Made with Canva' watermark on free exports is one of the most elegant viral loops ever designed. Every piece of output becomes a distribution channel. At Microsoft, we did something similar with Office — but accidentally, through file format dominance. Canva did it intentionally as a core growth mechanism. The Design School move is another masterstroke: by teaching people to think visually, they created more sophisticated users who naturally wanted premium templates. Education as retention is a massively underrated GTM strategy." />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '📦', company: 'Dropbox', color: '#0061FE', pivot: 'Nearly became a B2B licensing play',
                  detail: 'The team considered licensing Dropbox\'s sync technology to other companies before deciding the consumer product was the bigger opportunity.' },
                { emoji: '💬', company: 'Slack', color: '#4A154B', pivot: 'Almost killed the emoji feature',
                  detail: 'Butterfield\'s team nearly removed custom emoji, fearing it was too silly for business use — until user feedback made clear it was one of Slack\'s most-loved features.' },
                { emoji: '🎨', company: 'Canva', color: '#00C4CC', pivot: 'Started as a yearbook app for schools',
                  detail: 'Perkins\' first product was a yearbook design tool for schools in Australia. The broader "design for everyone" vision only emerged after years of iteration.' },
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

          {/* ── TEACHING SECTION ──────────────────────── */}
          <TeachingSection3 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(0,97,254,0.05)', border: '1px solid rgba(0,97,254,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="If you make something people love, the money will follow."
              author="Stewart Butterfield, Slack CEO" color="#0061FE" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              The freemium model is a bet on your product's ability to earn love and loyalty. The startups
              that win are those that turn free users into fans — and fans into a movement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🔁', title: 'Loops beat campaigns', body: 'A viral loop built into product compounds every day. An ad campaign stops when the budget runs out.' },
                { icon: '⚡', title: 'Friction is the enemy', body: "Every sign-up step, every required field, every wall — is a user you're losing. 'Do nothing' onboarding is a competitive moat." },
                { icon: '📊', title: 'Measure K-factor first', body: 'Before CAC, LTV, or ARR — know your viral coefficient. It determines whether growth is happening or just spending.' },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(0,97,254,0.2)', background: 'rgba(0,97,254,0.04)' }}>
                  <div className="text-2xl mb-3">{t.icon}</div>
                  <div className="font-sans font-bold text-sm text-primary mb-1">{t.title}</div>
                  <div className="font-body text-xs leading-5 text-muted">{t.body}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── NEXT CHAPTER ──────────────────────────── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
            <button onClick={handleClose} className="btn-ghost text-sm"><ArrowLeft size={14} /> Back to All Chapters</button>
            <div className="text-center sm:text-right">
              <div className="font-mono text-xs text-muted mb-1">Up Next</div>
              {onNavigate ? (
                <button onClick={onNavigate} className="font-sans font-bold text-sm text-blue hover:underline transition-all">
                  Chapter 04: The API Economy →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 04: The API Economy</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Stripe, Twilio &amp; Plaid — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
