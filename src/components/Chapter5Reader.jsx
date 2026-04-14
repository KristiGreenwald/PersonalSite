import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Users, Heart, Code2 } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#276EF1', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#276EF1' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#276EF1' }) {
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

// ─── Uber Surge Pricing Simulator ────────────────────────────────────────────────
function SurgePricingSimulator() {
  const [demand, setDemand] = useState(50)
  const surge = demand < 30 ? 1.0 : demand < 50 ? 1.2 : demand < 70 ? 1.5 : demand < 85 ? 2.0 : 2.9
  const drivers = demand < 30 ? 95 : demand < 50 ? 80 : demand < 70 ? 70 : demand < 85 ? 85 : 98
  const waitTime = demand < 30 ? 12 : demand < 50 ? 6 : demand < 70 ? 4 : demand < 85 ? 3 : 2
  const surgeColor = surge <= 1.0 ? '#22c55e' : surge <= 1.5 ? '#eab308' : surge <= 2.0 ? '#f97316' : '#ef4444'

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Surge Pricing Simulator</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Why Higher Prices = Shorter Waits</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Drag to change demand. Watch how surge pricing brings more drivers online and slashes wait times — the counterintuitive math that made Kalanick stand firm.
      </p>
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs text-muted">Rider Demand</span>
          <span className="font-mono text-sm font-bold" style={{ color: surgeColor }}>{demand}% capacity</span>
        </div>
        <input type="range" min="10" max="100" step="5" value={demand}
          onChange={(e) => setDemand(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(to right, ${surgeColor} 0%, ${surgeColor} ${demand}%, var(--color-surface-3) ${demand}%, var(--color-surface-3) 100%)` }}
        />
        <div className="flex justify-between mt-1 text-muted font-mono text-xs">
          <span>Low demand</span><span>Peak demand</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Surge Multiplier', val: `${surge}×`, color: surgeColor },
          { label: 'Drivers Online', val: `${drivers}%`, color: '#276EF1' },
          { label: 'Avg Wait Time', val: `${waitTime} min`, color: '#4ADE80' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border p-3 text-center" style={{ background: 'var(--color-surface)' }}>
            <div className="font-mono text-xs text-muted mb-1">{s.label}</div>
            <div className="font-sans font-black text-xl" style={{ color: s.color }}>{s.val}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 font-mono text-xs border" style={{ background: `${surgeColor}08`, borderColor: `${surgeColor}30`, color: surgeColor }}>
        {surge <= 1.0 && '🟢 Normal pricing — plenty of drivers available.'}
        {surge > 1.0 && surge <= 1.5 && '🟡 Slight surge — nudging more drivers onto the road.'}
        {surge > 1.5 && surge <= 2.0 && '🟠 High surge — significant driver incentive kicks in.'}
        {surge > 2.0 && '🔴 Peak surge — maximum driver mobilization. Wait times drop sharply.'}
      </div>
    </motion.div>
  )
}

// ─── Uber City Expansion Timeline ────────────────────────────────────────────────
function UberExpansion() {
  const cities = [
    { year: '2010', city: 'San Francisco', detail: 'Black car only. Invite-code only. Tech insiders.', color: '#276EF1', pct: 8 },
    { year: '2011', city: 'New York + Seattle', detail: 'UberX launches — private drivers, not just black cars.', color: '#276EF1', pct: 22 },
    { year: '2012', city: '20 US Cities', detail: 'Regulatory battle after battle. "Fight first, ask forgiveness later."', color: '#5BA3F5', pct: 40 },
    { year: '2013', city: '35 Countries', detail: 'Global expansion begins. India, UK, Brazil.', color: '#90C2FF', pct: 65 },
    { year: '2019', city: '700+ Cities', detail: 'IPO at $82B valuation. 5M+ active drivers.', color: '#4ADE80', pct: 100 },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="my-8 relative pl-12">
      <div className="section-label">Uber's Global Expansion</div>
      <div className="absolute left-4 top-6 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
      <div className="space-y-4">
        {cities.map((c, i) => (
          <motion.div key={c.city} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
            <div className="absolute -left-9 w-3.5 h-3.5 rounded-full border-2 mt-3"
              style={{ background: c.color, borderColor: 'var(--color-base)' }} />
            <div className="rounded-xl border border-border p-4 flex items-center gap-4" style={{ background: 'var(--color-surface)' }}>
              <div className="flex-1">
                <div className="font-mono text-xs text-muted mb-0.5">{c.year}</div>
                <div className="font-sans font-bold text-sm text-primary mb-0.5">{c.city}</div>
                <p className="font-body text-xs leading-4 text-muted">{c.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── DoorDash Market Share ────────────────────────────────────────────────────────
function DoorDashMarket() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const platforms = [
    { name: 'DoorDash', share: 67, color: '#FF3008' },
    { name: 'Uber Eats', share: 23, color: '#06C167' },
    { name: 'GrubHub', share: 7, color: '#F5602B' },
    { name: 'Others', share: 3, color: '#888' },
  ]
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">US Food Delivery — Market Share (2024)</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-6">
        From Google Forms to <span style={{ color: '#FF3008' }}>Market Leader</span>
      </h3>
      <div className="space-y-3 mb-6">
        {platforms.map((p, i) => (
          <div key={p.name}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs font-bold" style={{ color: p.color }}>{p.name}</span>
              <span className="font-mono text-xs font-bold" style={{ color: p.color }}>{p.share}%</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: p.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${p.share}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: i * 0.15 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted">DoorDash: started with Google Forms and founder-delivered food in 2012. Dominant market position by 2024.</p>
    </motion.div>
  )
}

// ─── DoorDash COVID Surge ─────────────────────────────────────────────────────────
function CovidSurge() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const quarters = [
    { q: 'Q3 2019', val: 1.4, pct: 14, color: '#FF3008' },
    { q: 'Q4 2019', val: 1.65, pct: 16, color: '#FF3008' },
    { q: 'Q1 2020', val: 1.8, pct: 18, color: '#FF3008' },
    { q: 'Q2 2020', val: 4.9, pct: 49, color: '#FF5A3D' },
    { q: 'Q3 2020', val: 7.5, pct: 75, color: '#FF7A58' },
    { q: 'Q4 2020', val: 10, pct: 100, color: '#4ADE80' },
  ]
  const maxH = 90

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">DoorDash Order Volume</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">"Five Years in Five Months"</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        COVID-19 compressed DoorDash's growth roadmap. What would have taken years happened in months.
      </p>
      <div className="flex items-end gap-2 h-28 mb-3">
        {quarters.map((q, i) => (
          <div key={q.q} className="flex-1 flex flex-col items-center gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: q.color }}>
              ${q.val}B
            </span>
            <motion.div className="w-full rounded-t-md" style={{ background: q.color }}
              initial={{ height: 0 }} animate={animated ? { height: `${Math.round((q.pct / 100) * maxH)}px` } : { height: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }} />
            <span className="font-mono text-xs text-muted" style={{ fontSize: '9px' }}>{q.q.replace('Q', 'Q')}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        <span className="font-mono text-xs text-muted">COVID-19 lockdowns begin → Q2 2020</span>
        <div className="flex-1 h-px border-t border-dashed border-border" />
        <span className="font-mono text-xs" style={{ color: '#4ADE80' }}>7× growth in 18 months</span>
      </div>
    </motion.div>
  )
}

// ─── TaskRabbit Trust Ladder ──────────────────────────────────────────────────────
function TaskRabbitTrustLadder() {
  const steps = [
    { step: '01', label: 'Background Checks', detail: 'Every Tasker vetted before their first job', color: '#5BBD72' },
    { step: '02', label: 'Identity Verification', detail: 'Government ID required, linked to real profile', color: '#4FA860' },
    { step: '03', label: 'Liability Insurance', detail: 'TaskRabbit covers up to $1M per task', color: '#3D9350' },
    { step: '04', label: 'Two-Way Reviews', detail: 'Both Tasker and client rate every interaction', color: '#2B7F40' },
    { step: '05', label: 'IKEA Partnership', detail: 'Global brand endorsement sealed consumer trust', color: '#4ADE80' },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">TaskRabbit's Trust Ladder</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        "Letting a stranger into your home" is the highest-stakes trust problem in consumer tech. TaskRabbit solved it rung by rung.
      </p>
      <div className="space-y-3">
        {steps.map((s, i) => (
          <motion.div key={s.step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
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

// ─── On-Demand Model Anatomy ──────────────────────────────────────────────────────
function OnDemandAnatomy() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const rows = [
    { supply: 'Drivers', platform: 'Uber', demand: 'Riders', color: '#276EF1' },
    { supply: 'Dashers', platform: 'DoorDash', demand: 'Hungry Customers', color: '#FF3008' },
    { supply: 'Taskers', platform: 'TaskRabbit', demand: 'Homeowners', color: '#5BBD72' },
  ]
  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The On-Demand Model</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Like marketplaces, on-demand platforms must solve both sides simultaneously. The difference: fulfillment happens in the physical world, in real time.
      </p>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <motion.div key={r.platform} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
            <div className="w-20 text-right">
              <div className="font-mono text-xs font-bold" style={{ color: r.color }}>{r.supply}</div>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <motion.div className="flex-1 h-0.5 rounded-full" style={{ background: r.color }}
                initial={{ scaleX: 0 }} animate={animated ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }} />
              <div className="rounded-lg px-3 py-1.5 border flex-shrink-0" style={{ background: `${r.color}12`, borderColor: `${r.color}40` }}>
                <span className="font-sans font-bold text-xs text-primary">{r.platform}</span>
              </div>
              <motion.div className="flex-1 h-0.5 rounded-full" style={{ background: r.color }}
                initial={{ scaleX: 0 }} animate={animated ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.1 }} />
            </div>
            <div className="w-28">
              <div className="font-mono text-xs font-bold" style={{ color: r.color }}>{r.demand}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-5">The critical difference from digital marketplaces: fulfillment is real-world, time-sensitive, and unforgiving. A 3-min delay is felt. A 3-day delay is survivable.</p>
    </motion.div>
  )
}

// ─── Teaching 5: Design Thinking Framework ────────────────────────────────────────
function DesignThinkingDiagram() {
  const [active, setActive] = useState(0)
  const steps = [
    { num: '01', label: 'Empathize', icon: '👂', color: '#00ED64', detail: "Spend time in your users' world. Join forums, read issues, watch how developers work. MongoDB's team embedded with DBAs for months before redesigning their query language." },
    { num: '02', label: 'Define', icon: '🎯', color: '#2496ED', detail: "Synthesize what you heard into a clear problem statement. Docker's team found: 'Developers waste 40% of setup time on environment config.' That became their north star." },
    { num: '03', label: 'Ideate', icon: '💡', color: '#FC6D26', detail: "Open brainstorming — including the community. GitLab runs public issue discussions where contributors propose features. The best ideas come from power users." },
    { num: '04', label: 'Prototype', icon: '🔧', color: '#9B59B6', detail: "Ship early and rough. Open source projects benefit from releasing alpha versions to the community. Fast feedback beats perfect planning." },
    { num: '05', label: 'Test', icon: '✅', color: '#4ADE80', detail: "Measure real-world usage, not surveys. MongoDB tracks query patterns across thousands of clusters. Docker monitors pull counts. Real behavior reveals truth." },
  ]
  const s = steps[active]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Design Thinking Framework</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">The 5-Step Process, Open Source Style</h3>
      <div className="flex gap-1 mb-6 flex-wrap">
        {steps.map((st, i) => (
          <button key={st.num} onClick={() => setActive(i)}
            className="flex-1 min-w-[80px] px-2 py-2 rounded-xl font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: active === i ? st.color : 'var(--color-surface)',
              borderColor: active === i ? st.color : 'var(--color-border)',
              color: active === i ? '#000' : 'rgb(var(--text-primary) / 0.6)',
            }}>
            <div className="text-lg mb-0.5">{st.icon}</div>
            {st.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border border-border p-5" style={{ background: 'var(--color-surface)' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="font-mono text-3xl font-black" style={{ color: s.color, opacity: 0.6 }}>{s.num}</div>
            <div>
              <div className="text-xl">{s.icon}</div>
              <div className="font-sans font-bold text-lg text-primary">{s.label}</div>
            </div>
          </div>
          <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{s.detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Open Source Case Studies ─────────────────────────────────────────────────────
function OpenSourceCaseStudies() {
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Community-Driven Excellence</div>
      <div className="space-y-4">
        {[
          {
            emoji: '🌿', name: 'MongoDB', color: '#00ED64',
            win: 'Made database setup dead-simple for developers',
            how: 'Obsessed over documentation, wrote "getting started" guides the community actually read, held office hours answering forum questions personally.',
            stat: '175M+ downloads',
          },
          {
            emoji: '🐳', name: 'Docker', color: '#2496ED',
            win: 'Turned containerization from a black art into a one-liner',
            how: 'Listened obsessively to community GitHub issues. Every feature that shipped in v1 came from community bug reports. Shipped alphas weekly.',
            stat: '13B+ pulls on Docker Hub',
          },
          {
            emoji: '🦊', name: 'GitLab', color: '#FC6D26',
            win: 'Beat GitHub by being radically transparent',
            how: 'Entire product roadmap was public. Code of conduct required. New contributors mentored. Company handbook fully open-sourced at handbook.gitlab.com.',
            stat: '30M+ registered users',
          },
        ].map((co, i) => (
          <motion.div key={co.name} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4 flex gap-4" style={{ background: 'var(--color-surface)' }}>
            <div className="w-10 h-10 rounded-xl text-xl flex-shrink-0 flex items-center justify-center" style={{ background: `${co.color}15`, border: `1px solid ${co.color}30` }}>
              {co.emoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-mono text-xs font-bold" style={{ color: co.color }}>{co.name}</span>
                <span className="font-mono text-xs text-muted">·</span>
                <span className="font-mono text-xs" style={{ color: '#4ADE80' }}>{co.stat}</span>
              </div>
              <div className="font-sans font-bold text-sm text-primary mb-1">{co.win}</div>
              <p className="font-body text-xs leading-5 text-muted">{co.how}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 5: Full Section ─────────────────────────────────────────────────────
function TeachingSection5() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'onboard', label: 'Can a new user get to "hello world" in under 5 minutes with your documentation?' },
    { id: 'feedback', label: 'Do you have a public, fast feedback loop? (Issue tracker, community calls, forum)' },
    { id: 'welcome', label: 'Do you actively welcome and mentor first-time contributors?' },
    { id: 'design', label: 'Are real users included in every design decision — not just internal teams?' },
    { id: 'culture', label: 'Do you have a code of conduct and a culture of inclusion in your community?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching Header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(0,237,100,0.06) 0%, rgba(36,150,237,0.04) 100%)', border: '1px solid rgba(0,237,100,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#00ED64', boxShadow: '0 0 16px rgba(0,237,100,0.35)' }}>
            <BookOpen size={18} style={{ color: '#000' }} />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#00ED64' }}>Teaching 5</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Product & UX</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Open source startups like MongoDB, Docker, and GitLab didn't just build great tools — they built
          thriving <strong className="text-primary">communities</strong>. In open source, your product's success is inseparable from the
          experience you create for users and contributors. World-class UX and community-driven design
          are the engines that turn a promising project into a movement.
        </p>
      </div>

      {/* Why Product & UX Matter in Open Source */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Community as UX Force Multiplier</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-5">Your Users Are Your Design Team</h3>
        <div className="space-y-3">
          {[
            { icon: <Code2 size={16} style={{ color: '#00ED64' }} />, color: '#00ED64', title: 'Clear Documentation', body: 'Great open source projects make it easy for anyone to get started. MongoDB\'s docs are legendary because they were written by reading thousands of forum questions, not writing what engineers assumed users needed.' },
            { icon: <Users size={16} style={{ color: '#2496ED' }} />, color: '#2496ED', title: 'Welcoming Onboarding', body: "Simple 'getting started' guides and contributor tutorials are as important as the code. Docker's 'Hello World in one command' removed the biggest barrier to adoption — fear of complexity." },
            { icon: <Heart size={16} style={{ color: '#FC6D26' }} />, color: '#FC6D26', title: 'Culture of Inclusion', body: "GitLab's fully public handbook, transparent roadmap, and mentorship program for new contributors turned passive users into active builders. Community isn't a feature — it's the product." },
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

      {/* Design Thinking */}
      <DesignThinkingDiagram />

      {/* Open Source Case Studies */}
      <OpenSourceCaseStudies />

      {/* Framework */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Community-First Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-6">Four Questions Before You Ship</h3>
        <div className="space-y-4">
          {[
            {
              num: '01', color: '#00ED64', title: 'How Easy Is the First 5 Minutes?',
              body: "If a developer can't reach 'hello world' in five minutes, you've lost them. Measure time-to-first-success obsessively. Every minute of friction is a contributor you're not getting.",
              example: 'MongoDB: install → connect → first query in under 3 minutes.',
            },
            {
              num: '02', color: '#2496ED', title: 'How Do You Collect and Act on Feedback?',
              body: "Public issue trackers, community calls, open RFCs. The feedback loop must be fast and visible. If contributors don't see their input reflected in the roadmap, they disengage.",
              example: 'GitLab: public issue boards, community voting, monthly roadmap transparency calls.',
            },
            {
              num: '03', color: '#FC6D26', title: 'Are Contributors Empowered and Included?',
              body: "Contribution guidelines, mentorship programs, codes of conduct, recognition in changelogs. Make contributing feel like joining a team, not submitting a ticket to a void.",
              example: 'Docker: "good first issue" tags, contributor shoutouts in release notes, Docker Captain program.',
            },
            {
              num: '04', color: '#4ADE80', title: 'Does Your Design Process Include Real Users?',
              body: "Empathy interviews, rapid prototyping in the open, public design discussions. Internal teams are blind to the friction that new users feel. Build your user research process before you build the feature.",
              example: 'MongoDB: Compass UI was designed based on 200+ user interviews with DBAs.',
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

      {/* Checklist */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Is Your Open Source Community Ready?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. Community-driven products require all five to grow sustainably.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(0,237,100,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(0,237,100,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#00ED64' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">🌱</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your community is ready to grow.</div>
              <div className="font-mono text-xs text-muted">Now open your roadmap, tag your first "good first issue," and welcome your first contributor by name.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} item{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining
                — open source community trust is built on all five pillars.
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
            { num: '01', color: '#00ED64', title: 'Community is Product', body: "Your ecosystem is as important as your code. Make it easy, inclusive, and rewarding to participate. MongoDB forums have answered more questions than their support team ever could." },
            { num: '02', color: '#2496ED', title: 'Iterate in the Open', body: "Rapid prototyping and transparent feedback loops lead to better products and more engaged users. Ship alphas early. Let the community break things before your enterprise customers do." },
            { num: '03', color: '#FC6D26', title: 'Empathy Drives Growth', body: "Understanding contributors' and users' perspectives leads to features and experiences that delight. GitLab's radical transparency — a fully public company handbook — is a community-building strategy, not a legal risk." },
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
        style={{ background: 'linear-gradient(135deg, rgba(0,237,100,0.06), rgba(0,237,100,0.02))', border: '1px solid rgba(0,237,100,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "In open source, world-class product and UX come from community-driven design and relentless focus on inclusion and feedback.",
            "Lowering barriers to entry — through documentation, onboarding, and culture — supercharges adoption and contribution.",
            "The best open source startups treat every user and contributor as a partner in building something great.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#00ED64' }}>
                <span className="font-mono text-xs font-bold text-black">{i + 1}</span>
              </div>
              <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.75)' }}>{point}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── Main Chapter 5 Reader ────────────────────────────────────────────────────────
export default function Chapter5Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#276EF1' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      {/* Header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch5-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#276EF1' }}>Chapter 05</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">On-Demand Everything</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">18 min read</span>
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
            <div className="section-label">On-Demand Everything</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              The Age of<br />Instant
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Uber, DoorDash, and TaskRabbit rewired our expectations of time — and built
              billion-dollar businesses on the most valuable commodity in the modern world: speed.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={5} suffix="M+" label="Uber Active Drivers" color="#276EF1" />
              <AnimatedStat end={67} suffix="% share" label="DoorDash US Market" color="#FF3008" />
              <AnimatedStat end={700} suffix="K+" label="TaskRabbit Taskers" color="#5BBD72" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── UBER ──────────────────────────────────── */}
          <CompanyHeader emoji="🚗" name="Uber" year="San Francisco · 2009"
            tagline="Tap a button, get a ride. An idea born on a snowy Paris night." color="#276EF1" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            It was a snowy Paris evening in 2008 when Travis Kalanick and Garrett Camp, stranded and
            frustrated, hatched a simple idea: tap a button, get a ride. That night, Uber was born — not
            as a polished app, but as a scrappy SMS-based prototype called UberCab. The founders' vision:
            <strong className="text-primary"> make transportation as reliable as running water.</strong>
          </p>

          <PullQuote quote="We wanted to make getting a ride as easy as ordering pizza. But we had no idea how much we'd have to fight for every inch."
            author="Travis Kalanick, Uber CEO" color="#276EF1" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Uber's first iteration wasn't about democratizing rides — it was about luxury. SF's black car
            drivers sat idle between jobs. Kalanick convinced them to join the platform, promising more fares
            and less downtime. The app launched quietly in 2010. Word spread among tech insiders through
            secret invite codes whispered at parties.
          </p>

          <SurgePricingSimulator />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            When Uber tried to launch in Washington, D.C., city officials threatened to arrest drivers.
            Kalanick responded with a media blitz and a petition that drew thousands of signatures in days.
            The city backed down. <strong className="text-primary">The "fight first, ask forgiveness later" playbook became legend.</strong>
          </p>

          <UberExpansion />

          <TranslatorNote color="#276EF1"
            note="At Microsoft, we had an entire team dedicated to regulatory compliance before launching any product in a new market. Uber's strategy was the opposite: move fast, create user demand so overwhelming that regulators faced public backlash if they cracked down. This only works when your product genuinely benefits consumers. Surge pricing was Uber's most misunderstood innovation — it's not greed, it's a real-time supply/demand balancer. The same mechanic Amazon uses for cloud computing, stock markets use for equities, and airlines use for seats. Uber just made it visible in daily life, which made it feel personal." />

          <div className="border-t border-border my-16" />

          {/* ── DOORDASH ──────────────────────────────── */}
          <CompanyHeader emoji="🍔" name="DoorDash" year="Stanford · 2012"
            tagline="Started with Google Forms and a bike. Became America's delivery leader." color="#FF3008" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2012, Tony Xu and three Stanford classmates noticed a problem: local restaurants wanted to
            deliver, but didn't have the staff or logistics. Their first MVP was a single-page website called
            PaloAltoDelivery.com, listing menus from a handful of eateries. Orders came via Google Forms.
            The founders delivered food themselves, on bikes.
          </p>

          <PullQuote quote="We didn't have a grand vision. We just wanted to help small businesses survive."
            author="Tony Xu, DoorDash CEO" color="#FF3008" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            DoorDash's breakthrough was its flexible "Dasher" fleet — gig workers picking up shifts on their
            own schedule. The company built sophisticated algorithms to match orders, drivers, and routes.
            <strong className="text-primary"> "Speed was everything,"</strong> said CTO Andy Fang. "But so was reliability. If we missed a
            delivery, we'd call the customer and hand-deliver a gift card."
          </p>

          <DoorDashMarket />
          <CovidSurge />

          <TranslatorNote color="#FF3008"
            note="DoorDash's 'ghost kitchen' bet is one of the most underappreciated pivots in recent startup history. By building delivery-only restaurants, they transformed from a logistics company into a restaurant operator — and created an entirely new category. At Microsoft, we'd call this 'platform leverage': using your distribution advantage to create new business lines that wouldn't exist without the core business. When COVID hit, DoorDash had already been building the muscle for this. 'We grew 5 years in 5 months' — Xu's quote understates how much institutional readiness made that surge possible." />

          <div className="border-t border-border my-16" />

          {/* ── TASKRABBIT ────────────────────────────── */}
          <CompanyHeader emoji="🐰" name="TaskRabbit" year="San Francisco · 2008"
            tagline="Help at your fingertips — and the hardest trust problem in consumer tech." color="#5BBD72" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2008, Leah Busque was late for a dinner party and out of dog food. She wondered: what if you
            could hire someone nearby to run errands? That night, she bought the domain RunMyErrand.com and
            began building what would become TaskRabbit.
          </p>

          <PullQuote quote="I wanted to create a marketplace for everyday help. But I had no idea how hard it would be to build trust."
            author="Leah Busque, TaskRabbit Founder" color="#5BBD72" />

          <TaskRabbitTrustLadder />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            A little-known secret: TaskRabbit's most loyal users were also its best workers. The company
            quietly recruited "power users" to become Taskers, creating a virtuous cycle of trust and quality.
            Monthly meetups and online forums built authentic community. In 2017,{' '}
            <strong className="text-primary">IKEA acquired TaskRabbit</strong>, seeing it as the perfect complement to its flat-pack empire.
          </p>

          <TranslatorNote color="#5BBD72"
            note="TaskRabbit's trust architecture — background checks, insurance, two-way reviews, identity verification — is the consumer equivalent of what enterprise software calls 'trust and compliance.' At Microsoft, we spent years and hundreds of millions of dollars buildingtrust frameworks for enterprise customers. Busque had to rebuild that from scratch for consumers hiring strangers to assemble furniture. The IKEA acquisition is ingenious: IKEA's brand carries world-class trust. Plugging TaskRabbit into that brand inheritance solved the consumer trust problem more effectively than any amount of background checks alone."/> 

          <div className="border-t border-border my-16" />

          {/* ── ON-DEMAND ANATOMY ─────────────────────── */}
          <OnDemandAnatomy />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🚗', company: 'Uber', color: '#276EF1', pivot: 'Almost carpooling-only',
                  detail: 'Early Uber considered launching as a carpooling-only service before realizing private rides were far more attractive to drivers and would-be riders alike. UberX — the everyman version — came later.' },
                { emoji: '🍔', company: 'DoorDash', color: '#FF3008', pivot: 'Briefly delivered office supplies and groceries',
                  detail: 'Before doubling down on restaurants, the team tested delivering office supplies and groceries. Unit economics didn\'t work. Focus on restaurants was the unlock — then they returned to groceries when COVID made it inevitable.' },
                { emoji: '🐰', company: 'TaskRabbit', color: '#5BBD72', pivot: 'Started as a reverse auction',
                  detail: 'The original model had Taskers bid on jobs — like a reverse auction. Complex, slow, anxiety-inducing. Switching to instant booking with fixed rates was the UX breakthrough that unlocked mainstream adoption.' },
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

          {/* ── TEACHING 5 ────────────────────────────── */}
          <TeachingSection5 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(39,110,241,0.05)', border: '1px solid rgba(39,110,241,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="We're not just delivering food. We're delivering time, freedom, and peace of mind."
              author="Tony Xu, DoorDash CEO" color="#276EF1" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              The on-demand revolution isn't just about convenience — it's about giving people back their most
              precious resource: time. The startups that win are those that make life easier, one tap at a time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '⚡', title: 'Speed is the product', body: "Every on-demand startup is really selling time. Optimize for it relentlessly. DoorDash's algorithms optimize routes, not just orders." },
                { icon: '🤝', title: 'Trust unlocks markets', body: "Without trust, no one lets a stranger in their car, home, or delivery bag. Build your trust infrastructure before your growth marketing." },
                { icon: '📊', title: 'Data beats intuition', body: "Surge pricing felt wrong intuitively. The data showed it worked. Let real-world behavior override internal assumptions." },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(39,110,241,0.2)', background: 'rgba(39,110,241,0.04)' }}>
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
                  Chapter 06: Hardware + Software →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 06: Hardware + Software</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Peloton, Ring &amp; Oura — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
