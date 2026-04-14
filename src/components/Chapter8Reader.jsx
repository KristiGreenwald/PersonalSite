import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Shield, AlertTriangle, Lock } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#E31937', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#E31937' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#E31937' }) {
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
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}>{emoji}</div>
      <div>
        <div className="font-mono text-xs text-muted mb-1">{year}</div>
        <h2 className="font-sans font-black text-3xl text-primary leading-none">{name}</h2>
        <p className="font-body text-sm mt-2" style={{ color: 'rgb(var(--text-primary) / 0.55)' }}>{tagline}</p>
      </div>
    </motion.div>
  )
}

// ─── Tesla Vertical Stack vs Competitors ─────────────────────────────────────────
function TeslaVsCompetitors() {
  const layers = [
    { label: 'Battery Design', tesla: true, gm: false, toyota: false },
    { label: 'Battery Manufacturing', tesla: true, gm: false, toyota: false },
    { label: 'Charging Network', tesla: true, gm: false, toyota: false },
    { label: 'Software / OTA Updates', tesla: true, gm: false, toyota: false },
    { label: 'Autonomous Driving Stack', tesla: true, gm: 'partial', toyota: false },
    { label: 'Vehicle Assembly', tesla: true, gm: true, toyota: true },
    { label: 'Retail / Sales', tesla: true, gm: false, toyota: false },
    { label: 'Energy / Solar', tesla: true, gm: false, toyota: false },
  ]

  const Cell = ({ val, color }) => (
    <td className="p-3 text-center">
      <div className="flex items-center justify-center">
        {val === true
          ? <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: color }}><span className="text-white font-bold text-xs">✓</span></div>
          : val === 'partial'
            ? <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: color + '60' }}><span className="text-white font-bold text-xs">~</span></div>
            : <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'var(--color-surface-3)' }}><span className="text-muted font-bold text-xs">—</span></div>
        }
      </div>
    </td>
  )

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border overflow-hidden" style={{ background: 'var(--color-surface-2)' }}>
      <div className="p-5 border-b border-border">
        <div className="section-label">Who Owns What: The EV Value Chain</div>
        <p className="font-body text-xs text-muted leading-5">Tesla owns every layer that matters. Competitors outsource the critical ones.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border" style={{ background: 'var(--color-surface-3)' }}>
              <th className="text-left p-3 font-mono text-xs text-muted w-48">Value Chain Layer</th>
              <th className="text-center p-3 font-mono text-xs font-bold" style={{ color: '#E31937' }}>Tesla</th>
              <th className="text-center p-3 font-mono text-xs font-bold text-muted">GM</th>
              <th className="text-center p-3 font-mono text-xs font-bold text-muted">Toyota</th>
            </tr>
          </thead>
          <tbody>
            {layers.map((l, i) => (
              <motion.tr key={l.label} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="border-b border-border" style={{ background: i % 2 === 0 ? 'var(--color-surface)' : 'transparent' }}>
                <td className="p-3 font-mono text-xs text-muted">{l.label}</td>
                <Cell val={l.tesla} color="#E31937" />
                <Cell val={l.gm} color="#888" />
                <Cell val={l.toyota} color="#888" />
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <p className="font-mono text-xs text-muted">Tesla controls 7 of 8 layers. GM and Toyota control 1–2. That's the vertical integration gap.</p>
      </div>
    </motion.div>
  )
}

// ─── Supercharger Network Growth ──────────────────────────────────────────────────
function SuperchargerGrowth() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { y: '2012', stations: 6, pct: 1 },
    { y: '2014', stations: 180, pct: 5 },
    { y: '2016', stations: 790, pct: 14 },
    { y: '2018', stations: 1421, pct: 25 },
    { y: '2020', stations: 2966, pct: 52 },
    { y: '2023', stations: 5000, pct: 88 },
    { y: '2024+', stations: 50000, pct: 100 },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Supercharger Gamble Paid Off</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">From 6 Stations to 50,000+</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Tesla built its own charging network before there was demand. Today competitors including Ford, GM, and Rivian pay Tesla to use it — converting a cost center into a revenue stream.
      </p>
      <div className="space-y-2 mb-6">
        {data.map((d, i) => (
          <div key={d.y}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-muted">{d.y}</span>
              <span className="font-mono text-xs font-bold" style={{ color: '#E31937' }}>
                {d.stations >= 1000 ? `${(d.stations / 1000).toFixed(0)}K+` : d.stations} {d.y === '2024+' ? 'connector ports' : 'stations'}
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: '#E31937' }}
                initial={{ width: 0 }} animate={animated ? { width: `${d.pct}%` } : { width: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(204,255,0,0.06)', borderColor: 'rgba(204,255,0,0.25)', color: '#4ADE80' }}>
        2023: Ford and GM announced they'd adopt Tesla's NACS charging standard. Tesla's "liability" became an open, industry-wide standard — and a new revenue line.
      </div>
    </motion.div>
  )
}

// ─── Tesla OTA Updates Timeline ───────────────────────────────────────────────────
function TeslaOTATimeline() {
  const updates = [
    { year: '2012', update: 'Autopilot prep', detail: 'Hardware deployed. Software activation sent months later via WiFi. Customers gained features they didn\'t pay for.' },
    { year: '2015', update: 'Autopilot 1.0', detail: 'Traffic-aware cruise control and autosteer deployed OTA to all compatible Model S vehicles globally. No dealer visit required.' },
    { year: '2017', update: 'Hurricane Irma response', detail: 'Tesla remotely extended battery range for Florida customers evacuating ahead of Hurricane Irma. Physical product changed with software.' },
    { year: '2020', update: 'FSD capability unlocks', detail: 'Customers who paid for Full Self-Driving gradually received new capabilities — autonomous navigation, smart summon — without visiting a shop.' },
    { year: '2022', update: 'Acceleration boost', detail: 'Model 3 owners could purchase improved 0-60 acceleration via in-app purchase. Same hardware. New experience. Pure software margin.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 relative pl-10">
      <div className="section-label">Tesla OTA Updates — The Car That Gets Better Over Time</div>
      <div className="absolute left-3 top-6 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
      <div className="space-y-4">
        {updates.map((u, i) => (
          <motion.div key={u.year} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
            <div className="absolute -left-8 w-3.5 h-3.5 rounded-full border-2 mt-3"
              style={{ background: '#E31937', borderColor: 'var(--color-base)' }} />
            <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-mono text-xs text-muted">{u.year}</span>
                <span className="font-mono text-xs font-bold" style={{ color: '#E31937' }}>{u.update}</span>
              </div>
              <p className="font-body text-xs leading-5 text-muted">{u.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Amazon Vertical Stack ────────────────────────────────────────────────────────
function AmazonVerticalStack() {
  const [active, setActive] = useState(null)
  const layers = [
    { label: 'AWS Cloud Infrastructure', color: '#FF9900', revenue: '$91B/yr (34% of Amazon)', margin: '30%+ operating margin', detail: 'What started as internal tooling became the internet\'s backbone. Netflix, Airbnb, and half the Fortune 500 run on AWS. Amazon\'s most profitable business was born from solving its own problem.' },
    { label: 'Prime Membership', color: '#FF9900', revenue: '$40B/yr in sub revenue', margin: 'Locks in $1,400+ annual spend', detail: '$139/year buys loyalty. Prime members spend 4× more than non-members. Every other layer of the stack becomes more valuable when a customer is Prime.' },
    { label: 'Marketplace (3P Sellers)', color: '#FFB347', revenue: '60%+ of units sold', margin: '10–15% take rate (pure software margin)', detail: 'Amazon doesn\'t own the inventory — it owned the platform. Third-party sellers pay listing fees, ad fees, and FBA fees. All margin, no inventory risk.' },
    { label: 'Alexa / Devices', color: '#FFB347', revenue: 'Loss leader — drives ecosystem lock-in', margin: 'Data + engagement flywheel', detail: 'Echo, Kindle, Fire TV — none are highly profitable hardware products. Each is a beachhead into a customer\'s home, feeding data back and driving Prime, streaming, and shopping engagement.' },
    { label: 'Fulfillment & Logistics', color: '#FFCC80', revenue: 'Internal + external (Amazon Shipping)', margin: 'Displaced UPS/FedEx for 70%+ of volume', detail: 'When FedEx couldn\'t keep up with Prime promises, Amazon built its own fleet of planes, vans, and delivery stations. What started as internal capability is now a competitor to the carriers.' },
    { label: 'Advertising', color: '#4ADE80', revenue: '$47B/yr (fastest growing segment)', margin: '~75% gross margin', detail: 'Amazon Ads became the third-largest digital ad platform (after Google and Meta) because intent data from shoppers is more valuable than search intent. You\'re advertising to people who are already buying.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Amazon's Vertical Empire</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Click an Layer to Explore</h3>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Six layers. Each built to solve an internal problem. Each now a business in its own right.
      </p>
      <div className="space-y-2 mb-4">
        {layers.map((l, i) => (
          <motion.button key={l.label} onClick={() => setActive(active === i ? null : i)}
            initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="w-full rounded-xl border p-3 text-left transition-all duration-200"
            style={{
              background: active === i ? `${l.color}12` : 'var(--color-surface)',
              borderColor: active === i ? `${l.color}40` : 'var(--color-border)',
            }}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-sans font-bold text-sm text-primary">{l.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>{l.revenue}</span>
            </div>
            <AnimatePresence>
              {active === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="mt-2 pt-2 border-t overflow-hidden" style={{ borderColor: `${l.color}30` }}>
                  <div className="font-mono text-xs mb-2" style={{ color: l.color }}>Margin: {l.margin}</div>
                  <p className="font-body text-xs leading-5 text-muted">{l.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <p className="font-mono text-xs text-muted">Each layer was built to serve Amazon's core. Each became a standalone business. That's vertical integration as compounding strategy.</p>
    </motion.div>
  )
}

// ─── Amazon AWS Profit Breakdown ──────────────────────────────────────────────────
function AWSProfitBreakdown() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const segments = [
    { name: 'AWS', pct: 74, profit: '$24.6B', color: '#FF9900' },
    { name: 'Advertising', pct: 18, profit: '$5.9B', color: '#FFB347' },
    { name: 'Third-Party Seller Services', pct: 6, profit: '$2.0B', color: '#FFCC80' },
    { name: 'Retail + other', pct: 2, profit: '~$0.7B', color: '#888' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Where Amazon's Profit Actually Comes From</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        The "everything store" makes almost no money selling things. AWS — a product built to solve an internal problem — generates 74% of all operating profit.
      </p>
      <div className="space-y-3 mb-4">
        {segments.map((s, i) => (
          <div key={s.name}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs font-bold" style={{ color: s.color }}>{s.name}</span>
              <span className="font-mono text-xs" style={{ color: s.color }}>{s.profit} · {s.pct}% of profit</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: s.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${s.pct}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(255,153,0,0.06)', borderColor: 'rgba(255,153,0,0.25)', color: '#FF9900' }}>
        "Your margin is my opportunity." — Bezos's mantra became literal when Amazon's internal efficiency investments turned into AWS, Ads, and Fulfillment-as-a-Service.
      </div>
    </motion.div>
  )
}

// ─── Warby Parker Value Chain ─────────────────────────────────────────────────────
function WarbyValueChain() {
  const steps = [
    { n: '01', label: 'Frame Design', icon: '✏️', color: '#4F43C8', detail: 'In-house design team. New styles launched 4× faster than licensed competitors. Direct feedback loop from store data to design.' },
    { n: '02', label: 'Lens Lab Mfg', icon: '🔬', color: '#6658D3', detail: 'Warby owns its own lens labs. Custom prescriptions cut in-house. 2-day turnaround vs 2-week industry standard.' },
    { n: '03', label: 'Online DTC', icon: '💻', color: '#7D6FDE', detail: 'No middleman. Full margin on every sale. Customer data stays in-house — feeding design, inventory, and marketing decisions.' },
    { n: '04', label: 'Home Try-On', icon: '📦', color: '#9486E9', detail: '5 frames, 5 days, free return. Eliminates the biggest barrier to online eyewear. Built their own logistics for it.' },
    { n: '05', label: 'Retail Stores', icon: '🏪', color: '#ABB0FF', detail: '200+ stores, all owned. Each one carries prescriptions on-site. No franchise risk. Brand experience is identical in Portland and Miami.' },
    { n: '06', label: 'Eye Exams', icon: '👁️', color: '#4ADE80', detail: 'In-house optometrists. Prescription in 15 minutes → order glasses → pick up in 2 days. Vertically integrated healthcare.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Warby Parker's Full Vertical Stack</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        From frame sketch to prescription on your face — Warby Parker controls every step. That's how they charge $95 where competitors charge $300+.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {steps.map((s, i) => (
          <motion.div key={s.n} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{s.icon}</span>
              <span className="font-mono text-xs font-bold" style={{ color: s.color }}>{s.n}</span>
            </div>
            <div className="font-sans font-bold text-sm text-primary mb-1">{s.label}</div>
            <p className="font-body text-xs leading-4 text-muted">{s.detail}</p>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Industry gross margin: ~35%. Warby Parker gross margin: ~57%. Vertical integration is the difference.</p>
    </motion.div>
  )
}

// ─── VI Strategy Cards ────────────────────────────────────────────────────────────
function VIStrategies() {
  const strategies = [
    { num: '01', color: '#E31937', title: 'Own What Differentiates You', body: "Tesla didn't need to own its steel suppliers — but it did need to own batteries, software, and charging. Identify the layers that create your competitive advantage and own them. Outsource the rest.", example: 'Tesla: batteries + software + charging = moat. Assembly = outsourceable.' },
    { num: '02', color: '#FF9900', title: 'Build Internal Tools to Sell Externally', body: "Amazon built AWS to solve its own scaling problems. When it worked, they sold access to others. Every internal tool is a potential product line. Build for yourself first — then ask who else has the same problem.", example: 'AWS, Amazon Ads, Amazon Logistics — all born from internal necessity.' },
    { num: '03', color: '#4F43C8', title: 'Vertical Integration = Price Control', body: "Warby Parker charges $95. LensCrafters charges $300+. Same lenses, different value chain ownership. Every middleman you remove becomes margin that you can either pocket or pass to the customer as lower prices.", example: 'Warby Parker gross margin: 57% vs industry average 35%.' },
    { num: '04', color: '#4ADE80', title: 'Start Vertical, Then Build the Platform', body: "The progression: solve your own problem → solve it better than anyone → sell the solution. Tesla's Supercharger network followed this arc. Now it's an industry standard that competitors pay to access.", example: 'Tesla Supercharger → NACS standard → revenue from Ford and GM.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Vertical Integration Strategies</div>
      <div className="space-y-4">
        {strategies.map((s, i) => (
          <motion.div key={s.num} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="flex gap-4 p-5 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
            <div className="font-mono text-3xl font-black flex-shrink-0 leading-none" style={{ color: s.color, opacity: 0.7 }}>{s.num}</div>
            <div className="flex-1">
              <div className="font-sans font-bold text-sm text-primary mb-1">{s.title}</div>
              <p className="font-body text-xs leading-5 text-muted mb-2">{s.body}</p>
              <div className="font-mono text-xs px-2 py-1 rounded inline-block" style={{ color: s.color, background: `${s.color}10`, border: `1px solid ${s.color}25` }}>
                📌 {s.example}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 8: Fintech Regulatory Map ──────────────────────────────────────────
function FintechRegulatoryMap() {
  const [active, setActive] = useState(0)
  const agencies = [
    {
      name: 'OCC', fullName: 'Office of the Comptroller of the Currency', color: '#1D4ED8',
      scope: 'National banks and federal savings associations',
      relevance: 'If you want a national bank charter, you talk to the OCC. Also handles fintech charters. Square and PayPal considered OCC charters before choosing state-by-state licensing.',
      affected: ['Neobanks', 'Lending platforms', 'Payment processors seeking bank charter'],
    },
    {
      name: 'CFPB', fullName: 'Consumer Financial Protection Bureau', color: '#7C3AED',
      scope: 'Consumer financial products and services',
      relevance: 'CFPB enforces TILA, FCRA, and fair lending laws. Every BNPL product, consumer loan, and credit card is on their radar. Robinhood and Plaid have both faced CFPB scrutiny.',
      affected: ['BNPL', 'Consumer lending', 'Credit products', 'Open banking'],
    },
    {
      name: 'SEC', fullName: 'Securities and Exchange Commission', color: '#0891B2',
      scope: 'Securities markets, investment products, exchanges',
      relevance: 'If your product touches securities — stock trading, crypto tokens, investment advice — you\'re in SEC territory. Robinhood\'s $65M SEC settlement in 2020 was a defining moment for retail fintech.',
      affected: ['Stock trading apps', 'Crypto platforms', 'Robo-advisors', 'Investment platforms'],
    },
    {
      name: 'FinCEN', fullName: 'Financial Crimes Enforcement Network', color: '#059669',
      scope: 'Anti-money laundering, Bank Secrecy Act compliance',
      relevance: 'Every payment processor, crypto exchange, and money transmitter must register with FinCEN and implement AML/BSA programs. Failure means criminal liability — not just fines.',
      affected: ['Crypto exchanges', 'Payment processors', 'Money remittance', 'Digital wallets'],
    },
    {
      name: 'State Regulators', fullName: 'State Banking & Insurance Departments', color: '#D97706',
      scope: 'Money transmission, lending, insurance in each state',
      relevance: 'The most painful part of US fintech compliance. To operate nationally as a money transmitter, you need a license in 49 states (Montana exempted). Each state has different requirements, fees, and timelines.',
      affected: ['Payment apps', 'Lending platforms', 'Insurance tech', 'Currency exchange'],
    },
  ]
  const a = agencies[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Fintech Regulatory Maze</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        US fintech startups don't have one regulator. They have five overlapping ones — often with conflicting requirements. Click each to understand what they care about.
      </p>
      <div className="flex gap-1 flex-wrap mb-5">
        {agencies.map((ag, i) => (
          <button key={ag.name} onClick={() => setActive(i)}
            className="px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: active === i ? ag.color : 'var(--color-surface)',
              borderColor: active === i ? ag.color : 'var(--color-border)',
              color: active === i ? '#fff' : 'rgb(var(--text-primary) / 0.6)',
            }}>{ag.name}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${a.color}30` }}>
          <div className="font-sans font-bold text-base text-primary mb-1">{a.name}</div>
          <div className="font-mono text-xs text-muted mb-3">{a.fullName}</div>
          <div className="font-mono text-xs mb-3 px-2 py-1 rounded inline-block" style={{ color: a.color, background: `${a.color}12`, border: `1px solid ${a.color}25` }}>
            {a.scope}
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{a.relevance}</p>
          <div>
            <div className="font-mono text-xs text-muted mb-2">Who this affects:</div>
            <div className="flex flex-wrap gap-1">
              {a.affected.map((af) => (
                <span key={af} className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: `${a.color}10`, color: a.color, border: `1px solid ${a.color}25` }}>{af}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 8: Key Regulations ─────────────────────────────────────────────────
function KeyRegulations() {
  const regs = [
    {
      name: 'BSA / AML', color: '#E31937', fullName: 'Bank Secrecy Act / Anti-Money Laundering',
      what: 'Financial institutions must monitor, record, and report suspicious transactions. File Suspicious Activity Reports (SARs) for transactions that look like money laundering.',
      consequence: 'Criminal liability for executives. MoneyGram paid $125M in AML fines. BitMEX executives were criminally charged.',
    },
    {
      name: 'KYC', color: '#FF9900', fullName: 'Know Your Customer',
      what: 'Identity verification for every user before account opening. Name, DOB, address, SSN or TIN. Ongoing monitoring for high-risk customers.',
      consequence: 'Failure = AML violations. Plaid, Stripe, and every payment processor have built KYC into their core infrastructure.',
    },
    {
      name: 'TILA / FCRA', color: '#7C3AED', fullName: 'Truth in Lending Act / Fair Credit Reporting Act',
      what: 'TILA requires clear disclosure of APR, fees, and loan terms. FCRA governs credit report accuracy and dispute rights.',
      consequence: 'Class action risk. SoFi paid $1.1M in FCRA settlements. Every BNPL product is now CFPB target territory.',
    },
    {
      name: 'Data Privacy', color: '#059669', fullName: 'GDPR / CCPA / State Privacy Laws',
      what: 'User data collection, storage, and sharing requires consent. Right to deletion. Right to access. Mandatory breach notification.',
      consequence: 'GDPR fines: up to 4% of global revenue. Meta fined $1.3B. California CCPA enforcement accelerating.',
    },
    {
      name: 'State Licensing', color: '#D97706', fullName: 'Money Transmitter Licenses',
      what: 'Operating as a money transmitter (payments, remittance, crypto) requires a license in each state. 49 states. Different requirements per state. 12–18 month timelines.',
      consequence: 'Unlicensed money transmission is a felony. Venmo\'s early operations violated state laws before licensing caught up.',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Key Regulations Every Fintech Must Know</div>
      <div className="space-y-3">
        {regs.map((r, i) => (
          <motion.div key={r.name} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded" style={{ background: `${r.color}12`, color: r.color, border: `1px solid ${r.color}25` }}>{r.name}</span>
              <span className="font-sans font-bold text-sm text-primary">{r.fullName}</span>
            </div>
            <p className="font-body text-xs leading-5 text-muted mb-2">{r.what}</p>
            <div className="flex items-start gap-2">
              <AlertTriangle size={12} className="flex-shrink-0 mt-0.5" style={{ color: r.color }} />
              <p className="font-mono text-xs text-muted">{r.consequence}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 8: Compliance Timeline ─────────────────────────────────────────────
function ComplianceTimeline() {
  const stages = [
    {
      stage: 'Pre-Launch', color: '#E31937',
      items: ['Define your regulatory category (money transmitter? investment advisor? lender?)', 'Hire a compliance advisor / fintech attorney', 'Apply for state money transmitter licenses (start 12–18 months early)', 'Build KYC and AML workflows into the product from day one'],
    },
    {
      stage: 'Seed / MVP', color: '#FF9900',
      items: ['Partner with a bank-as-a-service provider (Synapse, Column, Treasury Prime) for faster FDIC coverage', 'Implement automated transaction monitoring', 'Draft privacy policy and terms of service with legal counsel', 'Establish BSA Officer role (even if part-time)'],
    },
    {
      stage: 'Series A / Scale', color: '#4F43C8',
      items: ['Full-time compliance team hire', 'Annual BSA/AML risk assessment', 'Third-party compliance audit', 'CFPB-compliant disclosures for all consumer products'],
    },
    {
      stage: 'Series B+', color: '#4ADE80',
      items: ['Consider federal bank charter (OCC fintech charter) for national consistency', 'Board-level compliance committee', 'Regulatory sandbox participation in innovation-friendly states', 'International expansion compliance (PSD2, GDPR)'],
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Fintech Compliance Roadmap</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">What to Do and When</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Compliance is not a launch-day checkbox. It's a capability you build incrementally. Starting too late means retroactive remediation — which is 10× more expensive.
      </p>
      <div className="space-y-4">
        {stages.map((s, i) => (
          <motion.div key={s.stage} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="font-mono text-xs font-bold mb-2 px-2 py-1 rounded inline-block" style={{ color: s.color === '#CCFF00' ? '#000' : s.color, background: `${s.color}12`, border: `1px solid ${s.color}25` }}>
              {s.stage}
            </div>
            <div className="space-y-1.5">
              {s.items.map((item) => (
                <div key={item} className="flex gap-2 items-start p-2 rounded-lg" style={{ background: 'var(--color-surface)' }}>
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: s.color }} />
                  <span className="font-body text-xs leading-5 text-muted">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 8: Full Section ─────────────────────────────────────────────────────
function TeachingSection8() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'category', label: 'Have you identified your regulatory category: money transmitter, investment advisor, lender, or insurance?' },
    { id: 'kyc', label: 'Is KYC (identity verification) built into your onboarding — not added after launch?' },
    { id: 'bsa', label: 'Do you have a designated BSA/AML officer and transaction monitoring system?' },
    { id: 'license', label: 'Have you started the state money transmitter license process (12–18 months lead time)?' },
    { id: 'disclosure', label: 'Are all fees, APRs, and material terms disclosed clearly and prominently — not buried in footnotes?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.06) 0%, rgba(124,58,237,0.04) 100%)', border: '1px solid rgba(29,78,216,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1D4ED8', boxShadow: '0 0 16px rgba(29,78,216,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#1D4ED8' }}>Teaching 8</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Legal & Regulatory</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          For fintech startups like Square, Robinhood, and Plaid, legal and regulatory compliance isn't just a box to check —
          it's <strong className="text-primary">foundational to building trust, unlocking markets, and ensuring long-term survival.</strong> The regulatory
          landscape is complex and constantly evolving. Startups that invest in compliance early gain a durable competitive advantage.
        </p>
      </div>

      <FintechRegulatoryMap />
      <KeyRegulations />
      <ComplianceTimeline />

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Compliance as Competitive Advantage</div>
        <div className="space-y-4">
          {[
            { icon: <Shield size={16} style={{ color: '#1D4ED8' }} />, color: '#1D4ED8', title: 'Embed Compliance Early', body: "Retrofit compliance is 10× more expensive than built-in compliance. Square integrated BSA/AML into its onboarding from day one. Robinhood retrofitted after fines — a $65M SEC settlement and $70M FINRA fine. The lesson: compliance debt compounds just like technical debt." },
            { icon: <Lock size={16} style={{ color: '#7C3AED' }} />, color: '#7C3AED', title: 'Transparency Is the Product', body: "Clearly disclose all fees, APRs, and risks. This isn't just required by law — it's a brand strategy. Marcus by Goldman Sachs builds trust by putting APR prominently on the homepage. Opaque pricing is the fastest way to trigger CFPB investigations." },
            { icon: <AlertTriangle size={16} style={{ color: '#D97706' }} />, color: '#D97706', title: 'Regulations Change. Stay Ahead.', body: "CFPB's BNPL guidance, SEC's crypto enforcement, state-by-state privacy laws — the fintech regulatory landscape evolves quarterly. Ongoing compliance training for product and engineering teams isn't optional. Your product team needs to understand what they can and can't build." },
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

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Fintech Compliance Readiness Check</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. Regulators don't accept "we didn't know" as a defense.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(29,78,216,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(29,78,216,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#1D4ED8' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">⚖️</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your compliance foundation is solid.</div>
              <div className="font-mono text-xs text-muted">Now hire a fintech attorney to stress-test your model, and schedule your first third-party compliance audit.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} gap{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} identified — regulatory violations are existential for fintech. Fix gaps before launch, not after.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.06), rgba(29,78,216,0.02))', border: '1px solid rgba(29,78,216,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Fintech compliance is complex but essential: it protects your business, your customers, and your reputation.",
            "Early and ongoing investment in compliance enables faster growth, easier partnerships, and greater customer trust.",
            "The most successful fintechs treat compliance as a product feature — transparent, user-centric, and always evolving.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#1D4ED8' }}>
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

// ─── Main Chapter 8 Reader ────────────────────────────────────────────────────────
export default function Chapter8Reader({ onClose, onNavigate }) {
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

      <div className="absolute top-0 left-0 right-0 h-0.5 z-10" style={{ background: 'var(--color-border)' }}>
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#E31937' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch8-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#E31937' }}>Chapter 08</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Vertical Integration</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">19 min read</span>
            <button onClick={handleClose} className="p-2 rounded-full hover:bg-surface-3 transition-colors" aria-label="Close">
              <X size={16} className="text-muted" />
            </button>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="flex-1 overflow-y-auto" onScroll={onScroll}>
        <article className="max-w-3xl mx-auto px-6 py-16">

          {/* ── HERO ──────────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <div className="section-label">Vertical Integration</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Owning the<br />Experience
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Tesla, Amazon, and Warby Parker built their competitive moats not by innovating faster —
              but by refusing to outsource the parts of their business that mattered most.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={50} suffix="K+" label="Tesla Supercharger ports" color="#E31937" />
              <AnimatedStat end={91} suffix="B" prefix="$" label="AWS revenue/yr" color="#FF9900" />
              <AnimatedStat end={57} suffix="%" label="Warby Parker gross margin" color="#4F43C8" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── TESLA ─────────────────────────────────── */}
          <CompanyHeader emoji="⚡" name="Tesla" year="Palo Alto · 2003"
            tagline="They didn't just build a car. They built the entire ecosystem cars need to exist." color="#E31937" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In the early 2010s, the electric car was a punchline. Battery range was laughable, charging stations
            were rare, and the industry's giants were content to tinker on the sidelines. Enter Elon Musk, who
            saw not just a car, but a revolution — one that could only succeed if Tesla controlled every aspect
            of the experience.
          </p>

          <PullQuote quote="If you want to make a real difference, you can't just build a car. You have to build the whole ecosystem."
            author="Elon Musk" color="#E31937" />

          <TeslaVsCompetitors />
          <SuperchargerGrowth />
          <TeslaOTATimeline />

          <TranslatorNote color="#E31937"
            note="At Microsoft, we called this 'platform control' — and it was the central tension of every major product decision. When we built Windows, we owned the OS, the browser, the productivity suite, and (eventually) the cloud. But we didn't own the hardware — and Apple proved that matters. Tesla's vertical integration mirrors Apple's playbook more than any other car company's: closed ecosystem, proprietary charging, software-defined hardware, direct retail. The software moat is the hardest to replicate. A GM or Toyota can build a competitive battery. They cannot build a competitive software organization and culture in 5 years. Tesla has a decade head start on that." />

          <div className="border-t border-border my-16" />

          {/* ── AMAZON ────────────────────────────────── */}
          <CompanyHeader emoji="📦" name="Amazon" year="Seattle · 1994"
            tagline="Started with books. Built the backbone of the internet. Then monetized both." color="#FF9900" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Jeff Bezos started with books, but his ambition was always bigger: to build "the everything store."
            The secret to Amazon's dominance wasn't just low prices or fast shipping — it was vertical integration,
            from warehouses to delivery vans to cloud computing.
          </p>

          <PullQuote quote="Our goal is to control the customer experience from click to doorstep. If we don't, someone else will."
            author="Jeff Bezos" color="#FF9900" />

          <AmazonVerticalStack />
          <AWSProfitBreakdown />

          <TranslatorNote color="#FF9900"
            note="Jeff Bezos's 'your margin is my opportunity' quote is the most underrated strategic principle in business. It means: wherever a partner, supplier, or intermediary is making money in your value chain, that's a business Amazon will eventually build. AWS started because Amazon needed cheap, reliable cloud infrastructure and no one was selling it at the right price. Same with fulfillment, advertising, and devices. The lesson for founders: don't just look at competitors — look at every fee you pay in your supply chain. Each one is a vertical integration opportunity. And each one you capture compounds your moat." />

          <div className="border-t border-border my-16" />

          {/* ── WARBY PARKER ──────────────────────────── */}
          <CompanyHeader emoji="👓" name="Warby Parker" year="Philadelphia · 2010"
            tagline="Didn't disrupt the product. Disrupted the supply chain. Then charged half the price." color="#4F43C8" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2010, four friends at Wharton were fed up with the price of glasses. The eyewear industry was
            dominated by Luxottica — a company that owned most major brands, most retail opticians, and most
            insurance partnerships. The result: $300 glasses for frames that cost $5 to manufacture.
            Warby Parker's insight: design their own frames, sell directly, and cut out every middleman.
          </p>

          <PullQuote quote="We wanted to make buying glasses as easy as buying a book on Amazon. But to do that, we had to control every part of the process."
            author="Neil Blumenthal, Warby Parker Co-founder" color="#4F43C8" />

          <WarbyValueChain />

          <TranslatorNote color="#4F43C8"
            note="Warby Parker's story is a masterclass in identifying and dismantling an artificially maintained oligopoly. Luxottica controlled eyewear pricing not because glasses were expensive to make — but because they owned distribution, retail, insurance partnerships, and brands simultaneously. Warby didn't need to invent anything new. They just needed to own the same chain Luxottica owned, but start fresh without the legacy cost structure. Every industry has a Luxottica — a player that maintains pricing power through distribution control, not product quality. Finding that player and building a vertically integrated alternative is one of the most repeatable startup playbooks in existence." />

          <div className="border-t border-border my-16" />

          {/* ── VI STRATEGIES ─────────────────────────── */}
          <VIStrategies />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '⚡', company: 'Tesla', color: '#E31937', pivot: 'Nearly partnered on charging infrastructure',
                  detail: 'Tesla considered partnering with established networks and automakers on charging infrastructure before deciding that a proprietary network was the only way to guarantee the reliability and experience Musk demanded.' },
                { emoji: '📦', company: 'Amazon', color: '#FF9900', pivot: 'AWS nearly became a separate company',
                  detail: 'Amazon considered spinning AWS off as an independent company in its early years — before internal analysis revealed it was the highest-margin business in the portfolio. Keeping it internal was the most consequential M&A decision Amazon never made.' },
                { emoji: '👓', company: 'Warby Parker', color: '#4F43C8', pivot: 'Experimented with third-party retail',
                  detail: "Warby Parker briefly tested selling through third-party retailers before data showed that brand consistency and margin preservation required going back to direct-only distribution. Each wholesale partnership diluted both." },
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

          {/* ── TEACHING 8 ────────────────────────────── */}
          <TeachingSection8 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(227,25,55,0.05)', border: '1px solid rgba(227,25,55,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="If it was easy, everyone would do it." author="Elon Musk" color="#E31937" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Vertical integration is the ultimate power move. It's a bet that you can do it better, faster,
              and more customer-obsessed than anyone else. The startups that dare to own the stack are the ones
              that change the world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🔒', title: 'Own what differentiates', body: "Identify the 2–3 layers of your value chain that create your competitive advantage. Own those. Outsource the rest. Tesla owns batteries and software. Not steel." },
                { icon: '🔄', title: 'Internal tools become products', body: "Build for yourself first. If your solution to your own problem is good enough, it's probably good enough to sell. AWS is the most valuable proof of this." },
                { icon: '💰', title: 'VI = margin capture', body: "Every middleman you remove becomes margin you can invest in growth or pass to customers as lower prices. Warby Parker's 57% gross margin vs the industry's 35% is the math of vertical integration." },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(227,25,55,0.2)', background: 'rgba(227,25,55,0.04)' }}>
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
                  Chapter 09: Open Source Empires →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 09: Open Source Empires</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">MongoDB, GitLab &amp; Elastic — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
