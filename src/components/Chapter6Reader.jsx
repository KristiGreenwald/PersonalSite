import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Cpu, Shield, Activity } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#FF2D55', decimals = 0 }) {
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
    let frame = 0; const total = 60
    const timer = setInterval(() => {
      frame++
      setCount((1 - Math.pow(1 - frame / total, 3)) * end)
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

function PullQuote({ quote, author, color = '#FF2D55' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#FF2D55' }) {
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

// ─── Peloton Revenue Architecture ────────────────────────────────────────────────
function PelotonRevenueArch() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const segments = [
    { label: 'Subscription Revenue', pct: 58, val: '$1.8B/yr', color: '#FF2D55', note: '$44/mo · pure margin after content cost' },
    { label: 'Hardware Sales', pct: 35, val: '$1.1B/yr', color: '#FF6B82', note: 'Bike, Tread, Row — one-time purchase' },
    { label: 'Apparel & Accessories', pct: 7, val: '$220M/yr', color: '#FFB3BF', note: 'High-margin brand extension' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Peloton's Revenue Architecture (FY2021 Peak)</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">The Bike Was Never the Business</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        At peak, over half of Peloton's revenue came from subscriptions — not bike sales. The hardware was a portal. The subscription was the business.
      </p>
      <div className="space-y-4 mb-6">
        {segments.map((s, i) => (
          <div key={s.label}>
            <div className="flex justify-between mb-1.5 flex-wrap gap-1">
              <span className="font-mono text-xs font-bold" style={{ color: s.color }}>{s.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: s.color }}>{s.pct}% · {s.val}</span>
            </div>
            <div className="h-5 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full flex items-center px-2" style={{ background: s.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${s.pct}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: i * 0.18 }}>
                <span className="font-mono text-white text-xs truncate hidden sm:block">{s.note}</span>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(255,45,85,0.06)', borderColor: 'rgba(255,45,85,0.25)', color: '#FF2D55' }}>
        Key insight: Hardware gross margin ≈ 28%. Subscription gross margin ≈ 68%. Every subscriber makes the hardware worth selling at a loss.
      </div>
    </motion.div>
  )
}

// ─── Peloton Flywheel ─────────────────────────────────────────────────────────────
function PelotonFlywheel() {
  const [step, setStep] = useState(0)
  const steps = [
    { label: 'Customer buys bike', icon: '🚴', color: '#FF2D55', detail: 'High-quality hardware creates the "wow" moment. Premium feel = premium sub retention.' },
    { label: 'Subscribes to live classes', icon: '📺', color: '#FF4D6A', detail: 'Live instructor + leaderboard creates daily habit. Avg subscriber works out 22×/month.' },
    { label: 'Joins the community', icon: '🏅', color: '#FF6B82', detail: 'High-fives, tags, challenges. Community is the retention moat — harder to leave than Netflix.' },
    { label: 'Refers friends & family', icon: '📣', color: '#4ADE80', detail: '64% of Peloton new members discover via word of mouth. Community drives hardware sales.' },
  ]
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2200)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Peloton Flywheel</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Hardware → Content → Community → Word of Mouth → Hardware. Each cycle strengthens the next.
      </p>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {steps.map((s, i) => (
          <motion.div key={s.label} onClick={() => setStep(i)}
            animate={{ borderColor: step === i ? s.color : 'var(--color-border)', background: step === i ? `${s.color}10` : 'var(--color-surface)' }}
            className="rounded-xl border p-4 cursor-pointer transition-colors">
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="font-sans font-bold text-sm text-primary leading-tight">{s.label}</div>
          </motion.div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-4" style={{ background: `${steps[step].color}08`, borderColor: `${steps[step].color}30` }}>
          <div className="font-mono text-xs font-bold mb-1" style={{ color: steps[step].color }}>{steps[step].label}</div>
          <p className="font-body text-sm leading-5" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{steps[step].detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Ring Neighborhood Network ────────────────────────────────────────────────────
function RingNeighborhoodNetwork() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const houses = [
    { x: 50, y: 50, label: 'You', main: true },
    { x: 20, y: 20, label: 'Neighbor A' },
    { x: 80, y: 20, label: 'Neighbor B' },
    { x: 15, y: 60, label: 'Neighbor C' },
    { x: 85, y: 65, label: 'Neighbor D' },
    { x: 45, y: 85, label: 'Neighbor E' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Ring's Neighborhood Network Effect</div>
      <p className="font-body text-xs text-muted mb-4 leading-5">
        Every Ring device added strengthens the neighborhood safety network. The product becomes more valuable as adoption spreads — a classic network effect applied to home security.
      </p>
      <div className="relative h-52 w-full rounded-xl overflow-hidden mb-4" style={{ background: 'var(--color-surface-3)' }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {houses.slice(1).map((h, i) => (
            <motion.line key={i} x1="50" y1="50" x2={h.x} y2={h.y}
              stroke="#149DCE" strokeWidth="0.5" strokeDasharray="2 2"
              initial={{ pathLength: 0, opacity: 0 }} animate={animated ? { pathLength: 1, opacity: 0.5 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }} />
          ))}
          {houses.map((h, i) => (
            <motion.g key={i} initial={{ opacity: 0, scale: 0 }} animate={animated ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, type: 'spring' }}>
              <circle cx={h.x} cy={h.y} r={h.main ? 5 : 3}
                fill={h.main ? '#149DCE' : '#149DCE88'} />
              {h.main && <circle cx={h.x} cy={h.y} r="8" fill="none" stroke="#149DCE" strokeWidth="0.5" opacity="0.4" />}
            </motion.g>
          ))}
        </svg>
        {houses.map((h, i) => (
          <motion.div key={i} className="absolute font-mono text-xs font-bold"
            style={{ left: `${h.x}%`, top: `${h.y}%`, transform: 'translate(-50%,-200%)', color: h.main ? '#149DCE' : 'rgb(var(--text-primary) / 0.6)' }}
            initial={{ opacity: 0 }} animate={animated ? { opacity: 1 } : {}} transition={{ delay: i * 0.1 + 0.3 }}>
            {h.main ? '🏠 You' : '🏠'}
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { val: '400K+', label: 'Neighborhoods on Ring' },
          { val: '11M+', label: 'Devices sold' },
          { val: '$1B+', label: 'Amazon acquisition' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-sans font-black text-xl mb-0.5" style={{ color: '#149DCE' }}>{s.val}</div>
            <div className="font-mono text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Oura Data Layer ──────────────────────────────────────────────────────────────
function OuraDataLayer() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const layers = [
    { label: '1. Sensors', items: ['Heart rate', 'Body temp', 'SpO2', 'Accelerometer'], color: '#A855F7', width: '100%' },
    { label: '2. Raw Data', items: ['Sleep stages', 'HRV', 'Activity', 'Recovery score'], color: '#8B5CF6', width: '85%' },
    { label: '3. Insights', items: ['Readiness score', 'Sleep quality', 'Trends'], color: '#7C3AED', width: '65%' },
    { label: '4. Guidance', items: ['Personalized tips', 'Coaching', 'Health alerts'], color: '#4ADE80', width: '45%' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Oura's Data Value Stack</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Hardware is the Gateway, Data is the Product</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Oura collects 20+ biometric signals 24/7. The ring is a sensor bundle. The real value — and the subscription — is what happens to the data.
      </p>
      <div className="space-y-3">
        {layers.map((l, i) => (
          <motion.div key={l.label} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>{l.label}</span>
            </div>
            <div className="h-10 rounded-xl overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-xl flex items-center px-4 gap-3"
                style={{ background: l.color }} initial={{ width: 0 }}
                animate={animated ? { width: l.width } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }}>
                {l.items.map((item) => (
                  <span key={item} className="font-mono text-xs font-bold text-white whitespace-nowrap hidden sm:block">{item}</span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Without the subscription, Oura is a $299 pedometer. With it, it's your personal health scientist — which is why $6/mo retention is so strong.</p>
    </motion.div>
  )
}

// ─── Hardware vs Software Unit Economics ─────────────────────────────────────────
function HardwareSoftwareComparison() {
  const rows = [
    { metric: 'COGS', hw: '~55–70%', sw: '~5–15%', hwBad: true },
    { metric: 'Gross Margin', hw: '25–40%', sw: '65–80%', hwBad: true },
    { metric: 'Return Risk', hw: '5–15% return rate', sw: 'Near zero', hwBad: true },
    { metric: 'Support Cost', hw: 'High (physical defects)', sw: 'Patchable remotely', hwBad: true },
    { metric: 'Switching Cost', hw: 'Very high (physical device)', sw: 'Low (data portability)', hwBad: false },
    { metric: 'Trust Signal', hw: 'Physical = credible', sw: 'Intangible', hwBad: false },
    { metric: 'Recurring Revenue', hw: 'One-time + subscription possible', sw: 'Subscription native', hwBad: true },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border overflow-hidden" style={{ background: 'var(--color-surface-2)' }}>
      <div className="p-5 border-b border-border">
        <div className="section-label">Unit Economics Reality Check</div>
        <h3 className="font-sans font-bold text-xl text-primary">Hardware vs Software: The Trade-offs</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border" style={{ background: 'var(--color-surface-3)' }}>
              <th className="text-left p-3 font-mono text-xs text-muted">Metric</th>
              <th className="text-left p-3 font-mono text-xs font-bold" style={{ color: '#FF2D55' }}>Hardware</th>
              <th className="text-left p-3 font-mono text-xs font-bold" style={{ color: '#00ED64' }}>Pure Software</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <motion.tr key={r.metric} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="border-b border-border" style={{ background: i % 2 === 0 ? 'var(--color-surface)' : 'transparent' }}>
                <td className="p-3 font-mono text-xs text-muted">{r.metric}</td>
                <td className="p-3 font-mono text-xs" style={{ color: r.hwBad ? '#FF2D55' : '#CCFF00' }}>{r.hw}</td>
                <td className="p-3 font-mono text-xs" style={{ color: r.hwBad ? '#00ED64' : 'rgb(var(--text-primary) / 0.6)' }}>{r.sw}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <p className="font-mono text-xs text-muted">The playbook: use hardware's switching-cost moat + physical trust signal to justify a software-margin subscription on top.</p>
      </div>
    </motion.div>
  )
}

// ─── Teaching 6: Supply Chain Diagram ────────────────────────────────────────────
function SupplyChainDiagram() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const stages = [
    { label: 'Raw Materials', icon: '⛏️', color: '#FF2D55', subs: ['Metals', 'Plastics', 'Electronics'] },
    { label: 'Component Mfg', icon: '⚙️', color: '#FF6B82', subs: ['Sensors', 'Displays', 'Batteries'] },
    { label: 'Contract Assembly', icon: '🏭', color: '#A855F7', subs: ['Foxconn', 'Flex', 'Jabil'] },
    { label: 'Quality Control', icon: '✅', color: '#149DCE', subs: ['Testing', 'Certification', 'Inspection'] },
    { label: 'Logistics', icon: '🚢', color: '#00ED64', subs: ['Freight', 'Customs', 'Last-mile'] },
    { label: 'Customer', icon: '🏠', color: '#4ADE80', subs: ['Unbox', 'Activate', 'Subscribe'] },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Hardware Supply Chain Complexity</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Software ships with a git push. Hardware must survive six distinct stages — any one of which can kill your launch. Respect the chain.
      </p>
      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center overflow-x-auto pb-2">
        {stages.map((stage, i) => (
          <div key={stage.label} className="flex flex-row sm:flex-col items-center gap-2 sm:gap-1 flex-shrink-0">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={animated ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.12, type: 'spring' }}
              className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center border"
              style={{ background: `${stage.color}12`, borderColor: `${stage.color}35` }}>
              <span className="text-xl">{stage.icon}</span>
            </motion.div>
            <div className="text-center">
              <div className="font-mono text-xs font-bold whitespace-nowrap" style={{ color: stage.color }}>{stage.label}</div>
              <div className="font-mono text-xs text-muted whitespace-nowrap">{stage.subs.join(' · ')}</div>
            </div>
            {i < stages.length - 1 && (
              <motion.div className="hidden sm:block font-mono text-muted text-lg mx-1 flex-shrink-0"
                initial={{ opacity: 0 }} animate={animated ? { opacity: 1 } : {}} transition={{ delay: i * 0.12 + 0.3 }}>
                →
              </motion.div>
            )}
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Each arrow = a relationship to build, a risk to mitigate, a delay to plan for. Software has one of these stages. Hardware has six.</p>
    </motion.div>
  )
}

// ─── Teaching 6: Manufacturing Cost Calculator ────────────────────────────────────
function MfgCostCalc() {
  const [units, setUnits] = useState(1000)
  const bomCost = 180
  const assemblyCost = 45
  const qualityCost = 15
  const logisticsCost = 22
  const overheadCost = 28
  const totalCogs = bomCost + assemblyCost + qualityCost + logisticsCost + overheadCost
  const totalAllIn = totalCogs * units
  const msrp = 499
  const grossProfit = (msrp - totalCogs) * units
  const grossMargin = ((msrp - totalCogs) / msrp * 100).toFixed(1)
  const subRevYr = units * 44 * 12

  const lineItems = [
    { label: 'Bill of Materials (BOM)', val: bomCost, color: '#FF2D55' },
    { label: 'Contract Assembly', val: assemblyCost, color: '#FF6B82' },
    { label: 'Quality & Testing', val: qualityCost, color: '#A855F7' },
    { label: 'Logistics & Shipping', val: logisticsCost, color: '#149DCE' },
    { label: 'Overhead & Tooling', val: overheadCost, color: '#888' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Manufacturing Business Case</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Can the Unit Economics Work?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Drag to set production volume. See how costs stack up — and why subscriptions change everything.
      </p>
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs text-muted">Production Run</span>
          <span className="font-mono text-sm font-bold" style={{ color: '#FF2D55' }}>{units.toLocaleString()} units</span>
        </div>
        <input type="range" min="500" max="100000" step="500" value={units}
          onChange={(e) => setUnits(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(to right, #FF2D55 0%, #FF2D55 ${(units / 100000) * 100}%, var(--color-surface-3) ${(units / 100000) * 100}%, var(--color-surface-3) 100%)` }}
        />
        <div className="flex justify-between mt-1 text-muted font-mono text-xs">
          <span>500 units</span><span>100K units</span>
        </div>
      </div>
      <div className="space-y-2 mb-5">
        {lineItems.map((l) => (
          <div key={l.label} className="flex justify-between items-center py-1 border-b border-border">
            <span className="font-mono text-xs text-muted">{l.label}</span>
            <span className="font-mono text-xs font-bold" style={{ color: l.color }}>${l.val}/unit</span>
          </div>
        ))}
        <div className="flex justify-between items-center py-1 font-bold">
          <span className="font-mono text-xs text-primary">Total COGS / unit</span>
          <span className="font-mono text-sm" style={{ color: '#FF2D55' }}>${totalCogs}/unit</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl border border-border p-3 text-center" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-1">MSRP @ $499</div>
          <div className="font-mono text-xs text-muted mb-1">Gross Margin</div>
          <div className="font-sans font-black text-2xl" style={{ color: parseFloat(grossMargin) > 0 ? '#00ED64' : '#FF2D55' }}>{grossMargin}%</div>
        </div>
        <div className="rounded-xl border border-border p-3 text-center" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-1">Yr-1 Sub Revenue</div>
          <div className="font-mono text-xs text-muted mb-1">($44/mo × all units)</div>
          <div className="font-sans font-black text-2xl" style={{ color: '#4ADE80' }}>${(subRevYr / 1000000).toFixed(1)}M</div>
        </div>
      </div>
      <div className="rounded-xl px-4 py-3 border font-mono text-xs"
        style={{ background: 'rgba(204,255,0,0.06)', borderColor: 'rgba(204,255,0,0.25)', color: '#4ADE80' }}>
        With {units.toLocaleString()} sold: ${(grossProfit / 1000).toFixed(0)}K hardware profit + ${(subRevYr / 1000000).toFixed(1)}M/yr subscription = why Peloton's real bet was always the recurring line.
      </div>
    </motion.div>
  )
}

// ─── Teaching 6: Scaling Playbook ────────────────────────────────────────────────
function HardwareScalingPlaybook() {
  const [active, setActive] = useState(0)
  const steps = [
    {
      num: '01', color: '#FF2D55', title: 'Product-Market Fit Before Scale',
      body: "Don't rush to mass production. Early prototypes teach you about sourcing, manufacturing, and real customer needs — lessons that are critical before you commit to large production runs.",
      example: 'Tesla: Roadster → Model S → Model 3. Each generation funded lessons for the next.',
    },
    {
      num: '02', color: '#FF6B82', title: 'Build Supplier Relationships Early',
      body: "Hardware requires a network of suppliers, contract manufacturers, and logistics partners. These relationships take time. Start before you need them. Your network can unlock better pricing and faster pivots.",
      example: 'Peloton partnered with established manufacturers to ensure quality and scale production quickly.',
    },
    {
      num: '03', color: '#A855F7', title: 'Rigorous Process Documentation',
      body: "As you scale, poorly defined processes cripple operations. Standardize everything: assembly instructions, quality checks, packaging protocols. If it's not written down, it doesn't exist at scale.",
      example: 'Ring invested in repeatble quality processes, reducing returns and support costs significantly.',
    },
    {
      num: '04', color: '#149DCE', title: 'Compliance and Quality Control',
      body: "Navigate regulatory and safety requirements early. Ignoring compliance can cause costly delays or recalls. FCC, CE, UL — these take months. Start the certification process before you need it.",
      example: "Tesla's safety and compliance focus enabled faster entry into global markets.",
    },
    {
      num: '05', color: '#00ED64', title: 'Manufacturing Business Case Analysis',
      body: "Before mass production: who manufactures, where, at what cost? What are your quality and delivery benchmarks? Model your COGS, gross margins, and minimum order quantities before committing.",
      example: "Peloton's business case included detailed supply chain risk analysis and production cost modeling.",
    },
    {
      num: '06', color: '#4ADE80', title: 'Invest in Post-Sale Operations',
      body: "Unlike software, hardware can't be patched instantly. Invest in customer support, warranty processes, and clear communication channels from day one. A bad return experience kills word-of-mouth.",
      example: "Ring's rapid customer response built word-of-mouth trust that ad spend couldn't buy.",
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Hardware Scaling Playbook</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">Six Steps to Survive the Scale-Up</h3>
      <div className="flex gap-1 flex-wrap mb-5">
        {steps.map((s, i) => (
          <button key={s.num} onClick={() => setActive(i)}
            className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: active === i ? s.color : 'var(--color-surface)',
              borderColor: active === i ? s.color : 'var(--color-border)',
              color: active === i ? (s.color === '#CCFF00' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>{s.num}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${steps[active].color}30` }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="font-mono text-3xl font-black" style={{ color: steps[active].color, opacity: 0.7 }}>{steps[active].num}</div>
            <div className="font-sans font-bold text-base text-primary">{steps[active].title}</div>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{steps[active].body}</p>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: steps[active].color, background: `${steps[active].color}10`, border: `1px solid ${steps[active].color}25` }}>
            📌 {steps[active].example}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 6: Full Section ─────────────────────────────────────────────────────
function TeachingSection6() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'fit', label: 'Have you validated product-market fit with real users before committing to mass production?' },
    { id: 'supplier', label: 'Do you have at least two alternative suppliers for every critical component?' },
    { id: 'docs', label: 'Are your assembly instructions, QC checks, and packaging protocols fully documented?' },
    { id: 'compliance', label: 'Have you identified all regulatory certifications required (FCC, CE, UL) and started the process?' },
    { id: 'unit', label: 'Have you built a full unit economics model including COGS, return rates, and warranty costs?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching Header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(255,45,85,0.06) 0%, rgba(168,85,247,0.04) 100%)', border: '1px solid rgba(255,45,85,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#FF2D55', boxShadow: '0 0 16px rgba(255,45,85,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#FF2D55' }}>Teaching 6</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Scaling & Operations</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Scaling a hardware startup is a fundamentally different journey from scaling software. Peloton, Ring,
          and Tesla have shown that success depends not just on innovation, but on mastering
          <strong className="text-primary"> operations, manufacturing, process design, and supply chain relationships</strong> — all while growing fast
          enough to satisfy customers and investors.
        </p>
      </div>

      {/* Supply Chain */}
      <SupplyChainDiagram />

      {/* Scaling Playbook */}
      <HardwareScalingPlaybook />

      {/* Manufacturing Calculator */}
      <MfgCostCalc />

      {/* Framework */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">The Three Rules</div>
        <div className="space-y-4">
          {[
            { icon: <Shield size={16} style={{ color: '#FF2D55' }} />, color: '#FF2D55', title: 'Build Trust Before You Sell', body: "Hardware is hard to demo and impossible to free-trial at scale. Build an audience with valuable content and transparent communication before your launch. Peloton's Kickstarter campaign proved demand before breaking ground on a factory." },
            { icon: <Cpu size={16} style={{ color: '#A855F7' }} />, color: '#A855F7', title: 'Expect and Plan for Problems', body: "Mass production is rarely smooth. Anticipate issues: component shortages, quality failures, shipping delays. Partner with experienced manufacturers who have survived past crises. Your first factory run will have problems. Your partner's experience is the difference between a setback and a shutdown." },
            { icon: <Activity size={16} style={{ color: '#149DCE' }} />, color: '#149DCE', title: "Don't Neglect Operations", body: "Sales, support, and operations are as critical as engineering and marketing. Ring's rapid response to customer issues built word-of-mouth that no ad spend could match. The product unboxing and first-time setup experience IS your product." },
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

      {/* Checklist */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Are You Ready to Scale Hardware?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. Hardware scaling failures are usually operational, not technical.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(255,45,85,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(255,45,85,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#FF2D55' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">🏭</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">You're ready to scale production.</div>
              <div className="font-mono text-xs text-muted">Now find your contract manufacturer, submit for certification, and order your first production run.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} item{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining — hardware failures are almost always operational gaps, not technical ones.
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
            { num: '01', color: '#FF2D55', title: 'Build Trust Early', body: "Hardware is hard to demo or free-trial. Build your audience and trust before you sell, using content and transparency. Peloton's Kickstarter created believers before the factory did." },
            { num: '02', color: '#A855F7', title: 'Expect Problems', body: "Mass production is never smooth. Plan for component shortages, quality issues, shipping delays. The hardware founders who survive are those who build in contingency — of time, money, and relationships." },
            { num: '03', color: '#149DCE', title: 'Operations = Product', body: "Post-sale operations — support, warranty, setup experience — are part of the product. Ring's rapid support response and Ring's seamless setup drove word-of-mouth no campaign could match." },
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
        style={{ background: 'linear-gradient(135deg, rgba(255,45,85,0.06), rgba(255,45,85,0.02))', border: '1px solid rgba(255,45,85,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Scaling hardware requires mastery of operations, process design, and relationship management — beyond just product innovation.",
            "Validate product-market fit before scaling, and invest early in documentation, compliance, and quality control.",
            "Build trust with customers and partners, and be ready to solve problems quickly as you grow.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#FF2D55' }}>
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

// ─── Main Chapter 6 Reader ────────────────────────────────────────────────────────
export default function Chapter6Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#FF2D55' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      {/* Header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch6-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#FF2D55' }}>Chapter 06</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Hardware-Enabled Services</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">17 min read</span>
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
            <div className="section-label">Hardware-Enabled Services</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              When Devices<br />Become Destinies
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Peloton, Ring, and Oura turned physical products into subscription platforms —
              and discovered that the hardware was never the business.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={7} suffix="M+" label="Peloton Members" color="#FF2D55" />
              <AnimatedStat end={400} suffix="K+" label="Ring Neighborhoods" color="#149DCE" />
              <AnimatedStat end={1} suffix="M+ users" label="Oura Rings Sold" color="#A855F7" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── PELOTON ───────────────────────────────── */}
          <CompanyHeader emoji="🚴" name="Peloton" year="New York · 2012"
            tagline="The bike was never the business. The subscription was." color="#FF2D55" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2012, John Foley was frustrated. As a busy executive and father, he loved boutique cycling classes
            but could rarely make it to the studio. His vision: a sleek exercise bike with a screen, streaming
            live classes, and a monthly subscription for access.
            <strong className="text-primary"> "People thought we were nuts,"</strong> Foley recalled. "Hardware is hard. But we knew the magic was in the experience, not just the bike."
          </p>

          <PullQuote quote="We're a media company as much as a hardware company. People don't buy Peloton for the bike. They buy it for the feeling."
            author="John Foley, Peloton CEO" color="#FF2D55" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Peloton's first big break came from a Kickstarter campaign — not Silicon Valley VCs. After a disastrous
            pilot with partner gyms, Foley doubled down on building Peloton's own studio, hiring charismatic
            instructors and investing in TV-quality production. This "studio in a box" approach created a cult
            following and allowed Peloton to control every detail of the experience.
          </p>

          <PelotonRevenueArch />
          <PelotonFlywheel />

          <TranslatorNote color="#FF2D55"
            note="At Microsoft, the Xbox division ran the same playbook before Peloton existed: sell hardware at near cost, make money on games and Xbox Live subscriptions. Peloton took this further — they made the subscription experience so good that the hardware became just the gateway drug. The Peloton instructor culture (Robin Arzon, Cody Rigsby becoming celebrities) is something Microsoft Xbox never figured out: turning service employees into brand equity. Every Peloton subscriber isn't just a customer — they're a fan of a specific instructor. That parasocial loyalty is the hardest moat to replicate." />

          <div className="border-t border-border my-16" />

          {/* ── RING ──────────────────────────────────── */}
          <CompanyHeader emoji="🔔" name="Ring" year="Santa Monica · 2013"
            tagline="Rejected on Shark Tank. Acquired by Amazon for $1B+. The neighborhood network no one saw coming." color="#149DCE" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Jamie Siminoff was tinkering in his garage in 2011 when his wife complained she couldn't hear the
            doorbell while working in the backyard. He built a prototype video doorbell that sent alerts to his phone —
            called it Doorbot. Then he went on Shark Tank.
          </p>

          <PullQuote quote="Every investor passed on Shark Tank. But the exposure brought a flood of orders. That rejection was the best thing that ever happened to us."
            author="Jamie Siminoff, Ring Founder" color="#149DCE" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Ring's breakthrough wasn't hardware — it was network effects. Siminoff noticed users were sharing
            suspicious activity videos with neighbors. He launched the "Neighbors" feature, turning Ring from a
            gadget into a safety network. Every new Ring device strengthened the neighborhood web.
            <strong className="text-primary"> In 2018, Amazon acquired Ring for over $1 billion.</strong>
          </p>

          <RingNeighborhoodNetwork />

          <TranslatorNote color="#149DCE"
            note="Ring's 'Neighbors' feature is one of the most clever network-effect pivots in hardware history. Jamie didn't design a network — users showed him one was forming organically. The instinct to build the infrastructure around emerging user behavior is a masterclass in product observation. At Microsoft, we called this 'following the energy.' Users were already sharing Ring videos in Facebook groups. Siminoff built them a better tool for it — and in doing so, created a switching cost that had nothing to do with the doorbell hardware itself. You can't leave Ring without leaving your neighborhood's safety network." />

          <div className="border-t border-border my-16" />

          {/* ── OURA ──────────────────────────────────── */}
          <CompanyHeader emoji="💍" name="Oura" year="Oulu, Finland · 2013"
            tagline="A ring packed with sensors. A subscription packed with insights. The NBA's pandemic lifeline." color="#A855F7" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In the icy darkness of northern Finland, a team of engineers set out to solve a problem: how can you
            truly understand your health and sleep? Their answer was the Oura Ring — a sleek wearable packed with
            sensors that track sleep, activity, and readiness.
          </p>

          <PullQuote quote="We wanted something you could wear 24/7, that would disappear until you needed it."
            author="Petteri Lahtela, Oura Co-founder" color="#A855F7" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Oura's big break came during COVID-19. The NBA, desperate to keep players safe in the bubble, adopted
            Oura Rings to monitor health and detect early illness signs. The deal made headlines and put Oura on
            the map. But the real insight was what happened after: users loved the ring but couldn't interpret the data.
            <strong className="text-primary"> Oura invested in building the subscription service that turned data into guidance.</strong>
          </p>

          <OuraDataLayer />

          <TranslatorNote color="#A855F7"
            note="Oura's NBA bubble moment is a masterclass in B2B2C distribution. They didn't sell to 1M consumers — they sold to one buyer (the NBA) who created credibility with millions of consumers watching on TV. At Microsoft, we call this 'lighthouse customer strategy' — land one high-profile, visible customer whose use case validates your product for the entire market. The NBA endorsement did more for Oura's consumer brand than any influencer campaign could have. When LeBron James wears your product because it monitors his health — not because you paid him — that's a different kind of trust." />

          <div className="border-t border-border my-16" />

          {/* ── UNIT ECONOMICS ────────────────────────── */}
          <HardwareSoftwareComparison />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🚴', company: 'Peloton', color: '#FF2D55', pivot: 'Almost licensed its streaming tech',
                  detail: 'Peloton considered licensing its streaming technology to other fitness brands before deciding that controlling the full stack — hardware, content, and community — was the only way to own the experience.' },
                { emoji: '🔔', company: 'Ring', color: '#149DCE', pivot: 'Briefly explored subscription-free model',
                  detail: "Early Ring contemplated a one-time purchase with no ongoing fees. The data showed that Ring's most loyal, word-of-mouth users were subscribers — because the video storage and monitoring services were where the real value lived." },
                { emoji: '💍', company: 'Oura', color: '#A855F7', pivot: 'Started as a pure sleep tracker',
                  detail: 'The original Oura Ring was focused almost exclusively on sleep. User feedback revealed demand for activity, stress, readiness, and menstrual cycle tracking — expanding the use case from sleep tool to holistic wellness platform.' },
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

          {/* ── TEACHING 6 ────────────────────────────── */}
          <TeachingSection6 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(255,45,85,0.05)', border: '1px solid rgba(255,45,85,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="People don't buy Peloton for the bike. They buy it for the feeling."
              author="John Foley, Peloton CEO" color="#FF2D55" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Hardware-enabled services are about more than devices — they're about building habits, communities,
              and new ways of living. The startups that win are those that turn every product into a platform,
              and every customer into a lifelong member.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🔄', title: 'Hardware opens the door', body: "The physical product creates trust, switching costs, and the emotional 'hook.' The subscription is what walks through the door it opens." },
                { icon: '🌐', title: 'Services create the moat', body: "Peloton instructors, Ring's Neighbors network, Oura's insights. The longer a customer uses the service, the harder it is to leave. Hardware alone doesn't do that." },
                { icon: '📊', title: 'Recurring revenue changes everything', body: "A bike sale is $1,500 once. A subscription is $528/year forever. The LTV math transforms how you think about CAC, marketing, and hardware pricing." },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(255,45,85,0.2)', background: 'rgba(255,45,85,0.04)' }}>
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
                  Chapter 07: AI-First Startups →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 07: AI-First Startups</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">OpenAI, Anthropic &amp; Midjourney — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
