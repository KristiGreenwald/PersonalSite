import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, TrendingUp, Target, Lightbulb } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#FF00BF', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#FF00BF' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#FF00BF' }) {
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

// ─── First vs Second Mover Timeline ──────────────────────────────────────────────
function SecondMoverTimeline() {
  const battles = [
    {
      category: 'Social Networks', color: '#1877F2',
      first: { name: 'Friendster', year: '2002', fate: '💀 Shutdown 2015', fateColor: '#ef4444' },
      second: { name: 'Facebook', year: '2004', fate: '🏆 3B+ users', fateColor: '#22c55e' },
      gap: '2 years later',
    },
    {
      category: 'Ride Sharing', color: '#FF00BF',
      first: { name: 'Uber', year: '2009', fate: '🚗 $75B valuation', fateColor: '#276EF1' },
      second: { name: 'Lyft', year: '2012', fate: '🎉 32% US share', fateColor: '#FF00BF' },
      gap: '3 years later',
    },
    {
      category: 'Video Rental', color: '#E50914',
      first: { name: 'Blockbuster', year: '1985', fate: '💀 Bankrupt 2010', fateColor: '#ef4444' },
      second: { name: 'Netflix', year: '1997', fate: '🏆 260M subscribers', fateColor: '#22c55e' },
      gap: '12 years later',
    },
    {
      category: 'Eyewear DTC', color: '#4F43C8',
      first: 'Legacy Retailers', firstIsPlaceholder: true,
      firstPlaceholder: { name: 'Luxottica / LensCrafters', year: '1969+', fate: '📉 Losing DTC share', fateColor: '#888' },
      second: { name: 'Warby Parker', year: '2010', fate: '🏆 $540M revenue', fateColor: '#22c55e' },
      gap: '40+ years later',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">First Mover vs. Second Mover — Who Won?</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        In every case below, the second mover outperformed or outlived the pioneer by learning from their mistakes and building a better product.
      </p>
      <div className="space-y-4">
        {battles.map((b, i) => (
          <motion.div key={b.category} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.12 }}
            className="rounded-xl border border-border overflow-hidden" style={{ background: 'var(--color-surface)' }}>
            <div className="px-4 py-2 font-mono text-xs font-bold border-b border-border" style={{ color: b.color, background: `${b.color}08` }}>
              {b.category}
            </div>
            <div className="flex items-stretch divide-x divide-border">
              {/* First mover */}
              <div className="flex-1 p-3">
                <div className="font-mono text-xs text-muted mb-1">First Mover</div>
                <div className="font-sans font-bold text-sm text-primary mb-0.5">{b.first?.name || b.firstPlaceholder?.name}</div>
                <div className="font-mono text-xs text-muted mb-1">{b.first?.year || b.firstPlaceholder?.year}</div>
                <div className="font-mono text-xs font-bold" style={{ color: b.first?.fateColor || b.firstPlaceholder?.fateColor }}>
                  {b.first?.fate || b.firstPlaceholder?.fate}
                </div>
              </div>
              {/* Gap */}
              <div className="flex flex-col items-center justify-center px-3 flex-shrink-0" style={{ background: 'var(--color-surface-3)' }}>
                <div className="font-mono text-xs text-muted mb-1 text-center" style={{ fontSize: '9px' }}>{b.gap}</div>
                <div className="text-lg">→</div>
              </div>
              {/* Second mover */}
              <div className="flex-1 p-3" style={{ background: `${b.color}05` }}>
                <div className="font-mono text-xs font-bold mb-1" style={{ color: b.color }}>Second Mover</div>
                <div className="font-sans font-bold text-sm text-primary mb-0.5">{b.second.name}</div>
                <div className="font-mono text-xs text-muted mb-1">{b.second.year}</div>
                <div className="font-mono text-xs font-bold" style={{ color: b.second.fateColor }}>{b.second.fate}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Lyft vs Uber US Market Share ────────────────────────────────────────────────
function LyftUberChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const years = [
    { y: '2015', uber: 82, lyft: 18 },
    { y: '2017', uber: 77, lyft: 23 },
    { y: '2019', uber: 69, lyft: 29 },
    { y: '2021', uber: 68, lyft: 31 },
    { y: '2023', uber: 67, lyft: 32 },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">US Rideshare Market Share Over Time</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Lyft entered 3 years after Uber. By focusing on brand differentiation and the "friendly alternative" strategy, it carved out a durable 30%+ market position — in a market Uber supposedly owned.
      </p>
      <div className="space-y-4">
        {years.map((yr, i) => (
          <div key={yr.y}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-muted">{yr.y}</span>
              <div className="flex gap-4">
                <span className="font-mono text-xs font-bold" style={{ color: '#276EF1' }}>Uber {yr.uber}%</span>
                <span className="font-mono text-xs font-bold" style={{ color: '#FF00BF' }}>Lyft {yr.lyft}%</span>
              </div>
            </div>
            <div className="flex h-4 rounded-full overflow-hidden">
              <motion.div style={{ background: '#276EF1' }}
                initial={{ width: 0 }} animate={animated ? { width: `${yr.uber}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.12 }} />
              <motion.div style={{ background: '#FF00BF' }}
                initial={{ width: 0 }} animate={animated ? { width: `${yr.lyft}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.12 + 0.1 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Lyft grew from 18% → 32% share in 8 years — without being cheaper, and without being first. Brand differentiation is a real moat.</p>
    </motion.div>
  )
}

// ─── Facebook Staged Expansion ────────────────────────────────────────────────────
function FacebookExpansion() {
  const [step, setStep] = useState(0)
  const stages = [
    { label: 'Harvard only', year: 'Feb 2004', users: '1K', detail: 'Launch limited to Harvard students. Exclusivity created instant social status and word-of-mouth.', color: '#1877F2', scale: '10%' },
    { label: 'Ivy League + Stanford', year: 'Mar 2004', users: '30K', detail: 'Expanded carefully — maintaining the "elite" feel. Being on Facebook meant something. MySpace was for everyone. Facebook was selective.', color: '#2085F5', scale: '22%' },
    { label: 'All US universities', year: 'Sep 2004', users: '1M', detail: 'Opened to all college campuses. Real-name policy and .edu email kept quality high. Every university felt like a launch.', color: '#3AA0FF', scale: '45%' },
    { label: 'High schools + work', year: '2005–2006', users: '12M', detail: 'Methodical expansion. Each new group had its own identity layer — the product scaled with the network, not ahead of it.', color: '#5BB5FF', scale: '65%' },
    { label: 'Open to everyone', year: 'Sep 2006', users: '50M→3B', detail: 'By the time Facebook opened to everyone, it had built the strongest social graph in history. MySpace had already lost the culture war.', color: '#4ADE80', scale: '100%' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Facebook's Methodical Expansion</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Why Slow Was Fast</h3>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Facebook didn't rush to beat MySpace. It built a stronger product for a smaller audience — then expanded. By the time it opened to everyone, MySpace was already losing.
      </p>
      <div className="flex gap-1 mb-5 flex-wrap">
        {stages.map((s, i) => (
          <button key={s.label} onClick={() => setStep(i)}
            className="flex-1 min-w-[80px] px-2 py-2 rounded-xl border font-mono text-xs font-bold transition-all duration-200 text-center"
            style={{
              background: step === i ? s.color : 'var(--color-surface)',
              borderColor: step === i ? s.color : 'var(--color-border)',
              color: step === i ? (i === 4 ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>
            {s.year}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="font-mono text-xs font-bold px-2 py-1 rounded" style={{ background: stages[step].color + '20', color: stages[step].color }}>
              {stages[step].users} users
            </div>
            <div className="font-sans font-bold text-sm text-primary">{stages[step].label}</div>
          </div>
          <div className="h-3 rounded-full overflow-hidden mb-4" style={{ background: 'var(--color-surface-3)' }}>
            <motion.div className="h-full rounded-full" style={{ background: stages[step].color }}
              animate={{ width: stages[step].scale }} transition={{ duration: 0.7 }} />
          </div>
          <p className="font-body text-sm leading-6 text-muted">{stages[step].detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Netflix vs Blockbuster ───────────────────────────────────────────────────────
function NetflixBlockbuster() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { y: '2000', bb: 9000, nf: 0.5 },
    { y: '2003', bb: 8500, nf: 1.5 },
    { y: '2005', bb: 7000, nf: 4.2 },
    { y: '2007', bb: 5000, nf: 6.8 },
    { y: '2008', bb: 3000, nf: 9.4 },
    { y: '2010', bb: 0, nf: 20 },
  ]
  const maxBB = 9000; const maxNF = 260

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Death Cross</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Blockbuster Stores vs Netflix Subscribers</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Netflix launched 12 years after Blockbuster. As one declined, the other grew — until the crossover became a corporate death sentence.
      </p>
      <div className="flex items-end gap-3 h-32 mb-4">
        {data.map((d, i) => (
          <div key={d.y} className="flex-1 flex flex-col items-center gap-0.5">
            <div className="w-full flex gap-0.5 items-end" style={{ height: '96px' }}>
              <motion.div className="flex-1 rounded-t-sm" style={{ background: '#1877F2' }}
                title={`Blockbuster stores: ${d.bb.toLocaleString()}`}
                initial={{ height: 0 }} animate={animated ? { height: `${(d.bb / maxBB) * 96}px` } : { height: 0 }}
                transition={{ duration: 0.9, delay: i * 0.1 }} />
              <motion.div className="flex-1 rounded-t-sm" style={{ background: '#E50914' }}
                title={`Netflix subs: ${d.nf}M`}
                initial={{ height: 0 }} animate={animated ? { height: `${Math.min((d.nf / maxNF) * 96 * 5, 96)}px` } : { height: 0 }}
                transition={{ duration: 0.9, delay: i * 0.1 + 0.05 }} />
            </div>
            <span className="font-mono text-xs text-muted">{d.y}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mb-4 flex-wrap">
        {[{ color: '#1877F2', label: 'Blockbuster stores' }, { color: '#E50914', label: 'Netflix subscribers (scaled)' }].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
            <span className="font-mono text-xs text-muted">{l.label}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { val: '9,094', label: 'Blockbuster stores (peak 2004)', color: '#1877F2' },
          { val: '0', label: 'Blockbuster stores (2010)', color: '#ef4444' },
          { val: '260M+', label: 'Netflix subscribers today', color: '#E50914' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-sans font-black text-xl mb-0.5" style={{ color: s.color }}>{s.val}</div>
            <div className="font-mono text-xs text-muted leading-3">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── 5 Second-Mover Strategies ────────────────────────────────────────────────────
function SecondMoverStrategies() {
  const [active, setActive] = useState(0)
  const strategies = [
    {
      num: '01', color: '#FF00BF', label: `Learn From First Mover's Mistakes`,
      detail: "The pioneer runs the product experiments — and pays for the failures. Second movers get the results for free. Lyft watched every Uber PR crisis and regulatory loss, then positioned itself as the opposite. Netflix watched Blockbuster alienate customers with late fees, then built a model with zero friction.",
      example: 'Lyft waited for Uber to define the market — then built the brand Uber\'s culture prevented it from having.',
    },
    {
      num: '02', color: '#1877F2', label: 'Target Underserved Segments',
      detail: "First movers go wide. Second movers go deep. Facebook didn't try to beat Friendster at its own game — it found a segment (college campuses) where a better experience would matter more and spread faster. Warby Parker didn't try to out-retail LensCrafters — it found the online-first buyer the incumbents were ignoring.",
      example: "Facebook: Harvard → Ivy League → all US universities. Control your initial segment completely before expanding.",
    },
    {
      num: '03', color: '#E50914', label: 'Build a Differentiated Brand',
      detail: "Copying the incumbent's positioning is a death sentence. Lyft's pink mustache and 'your friend with a car' was a direct brand counter-punch against Uber's black-car corporate image. You don't fight the first mover on their terms — you fight them on different terms.",
      example: "Lyft: friendliness and community vs Uber: efficiency and reach. Two viable positions in the same market.",
    },
    {
      num: '04', color: '#4F43C8', label: 'Innovate on the Business Model',
      detail: "Netflix didn't invent mail delivery or video rental. It invented the subscription model for rental — no late fees, no per-movie charges. Warby Parker didn't invent glasses. It invented the home try-on + DTC model. Second movers win by changing the rules of the game, not playing by the first mover's rules.",
      example: "Netflix: DVD subscription with no late fees. A business model innovation that had nothing to do with content.",
    },
    {
      num: '05', color: '#4ADE80', label: 'Exploit an Educated Market',
      detail: "The first mover spends millions educating customers about a new category. Second movers reap the dividend. Uber educated the world that ride-sharing is safe, legal, and convenient. Lyft entered a market where that battle was already won. Friendster and MySpace taught 200M people what social networking was. Facebook took them.",
      example: "Lyft's CAC was lower than Uber's because Uber had already convinced the world ride-sharing was normal.",
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The 5 Second-Mover Strategies</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">How to Turn Being Late into an Advantage</h3>
      <div className="flex gap-1 mb-5 flex-wrap">
        {strategies.map((s, i) => (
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
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${strategies[active].color}30` }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="font-mono text-3xl font-black" style={{ color: strategies[active].color, opacity: 0.7 }}>{strategies[active].num}</div>
            <div className="font-sans font-bold text-base text-primary">{strategies[active].label}</div>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{strategies[active].detail}</p>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: strategies[active].color, background: `${strategies[active].color}10`, border: `1px solid ${strategies[active].color}25` }}>
            📌 {strategies[active].example}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 7: AI Funding Landscape ────────────────────────────────────────────
function AIFundingLandscape() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const rounds = [
    { stage: 'Pre-Seed', range: '$250K–$2M', note: 'Friends, angels, accelerators (YC gives $500K)', color: '#10A37F', pct: 15 },
    { stage: 'Seed', range: '$1M–$5M', note: 'MVPs, early users, SAFE/convertible notes', color: '#10A37F', pct: 28 },
    { stage: 'Series A', range: '$5M–$25M', note: 'Product-market fit, early revenue, team build', color: '#7B61FF', pct: 50 },
    { stage: 'Series B', range: '$25M–$100M', note: 'Scaling GTM, compute infra, talent', color: '#CF6679', pct: 75 },
    { stage: 'Series C+', range: '$100M–$1B+', note: 'Market dominance, international, OpenAI territory', color: '#4ADE80', pct: 100 },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">AI Startup Funding Stages</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        AI companies typically need more capital per stage than traditional SaaS — compute infrastructure and talent costs are 3–10× higher. Plan your runway accordingly.
      </p>
      <div className="space-y-3">
        {rounds.map((r, i) => (
          <motion.div key={r.stage} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="flex justify-between mb-1.5 flex-wrap gap-1">
              <span className="font-mono text-xs font-bold" style={{ color: r.color }}>{r.stage}</span>
              <span className="font-mono text-xs" style={{ color: r.color }}>{r.range}</span>
            </div>
            <div className="h-10 rounded-xl overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-xl flex items-center px-4"
                style={{ background: r.color }} initial={{ width: 0 }}
                animate={animated ? { width: `${r.pct}%` } : { width: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }}>
                <span className="font-body text-xs font-bold text-white truncate">{r.note}</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t border-border">
        <div className="font-mono text-xs text-muted">2023 reality: AI startups raised nearly <span style={{ color: '#10A37F' }}>$50B globally</span>. Average pre-seed AI valuation: <span style={{ color: '#7B61FF' }}>$3.5M</span>. OpenAI raised <span style={{ color: '#4ADE80' }}>$13B+</span> from Microsoft alone.</div>
      </div>
    </motion.div>
  )
}

// ─── Teaching 7: Burn Rate / Runway Calculator ────────────────────────────────────
function BurnRateCalc() {
  const [monthlyBurn, setMonthlyBurn] = useState(150)
  const [cashInBank, setCashInBank] = useState(1800)
  const [computeCost, setComputeCost] = useState(40)
  const [headcount, setHeadcount] = useState(8)

  const avgSalary = 180 // $K/yr avg AI engineer
  const salaryBurn = (headcount * avgSalary) / 12
  const totalBurn = salaryBurn + computeCost + (monthlyBurn - salaryBurn - computeCost > 0 ? monthlyBurn - salaryBurn - computeCost : 0)
  const actualBurn = salaryBurn + computeCost + 30 // assume $30K ops overhead
  const runway = cashInBank / actualBurn
  const runwayColor = runway < 6 ? '#ef4444' : runway < 12 ? '#eab308' : '#22c55e'

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">AI Startup Burn Rate Calculator</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">How Long Is Your Runway?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        AI startups burn faster than SaaS due to compute and talent costs. Model your runway before every fundraise.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        {[
          { label: 'Cash in Bank ($K)', val: cashInBank, setVal: setCashInBank, min: 100, max: 20000, step: 100, color: '#10A37F' },
          { label: 'Engineering Headcount', val: headcount, setVal: setHeadcount, min: 1, max: 50, step: 1, color: '#7B61FF' },
          { label: 'Monthly Compute Cost ($K)', val: computeCost, setVal: setComputeCost, min: 5, max: 500, step: 5, color: '#CF6679' },
        ].map((s) => (
          <div key={s.label}>
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-muted">{s.label}</span>
              <span className="font-mono text-sm font-bold" style={{ color: s.color }}>
                {s.label.includes('$') ? `$${s.val.toLocaleString()}K` : s.val}
              </span>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.val}
              onChange={(e) => s.setVal(parseInt(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{ background: `linear-gradient(to right, ${s.color} 0%, ${s.color} ${((s.val - s.min) / (s.max - s.min)) * 100}%, var(--color-surface-3) ${((s.val - s.min) / (s.max - s.min)) * 100}%, var(--color-surface-3) 100%)` }}
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border p-4 mb-4" style={{ background: 'var(--color-surface)' }}>
        <div className="font-mono text-xs text-muted mb-3">Monthly Burn Breakdown</div>
        <div className="space-y-2">
          {[
            { label: `Engineering (${headcount} × $${avgSalary}K/yr avg)`, val: salaryBurn, color: '#7B61FF' },
            { label: 'Compute / GPU Infrastructure', val: computeCost, color: '#CF6679' },
            { label: 'Ops, office, misc', val: 30, color: '#888' },
          ].map((l) => (
            <div key={l.label} className="flex justify-between items-center">
              <span className="font-mono text-xs text-muted">{l.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>${l.val.toFixed(0)}K/mo</span>
            </div>
          ))}
          <div className="border-t border-border pt-2 mt-2 flex justify-between">
            <span className="font-mono text-xs font-bold text-primary">Total Burn</span>
            <span className="font-mono text-sm font-bold" style={{ color: '#FF2D55' }}>${actualBurn.toFixed(0)}K/mo</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="text-center rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-1">Runway</div>
          <div className="font-sans font-black text-3xl mb-1" style={{ color: runwayColor }}>{runway.toFixed(1)} mo</div>
          <div className="font-mono text-xs" style={{ color: runwayColor }}>
            {runway < 6 ? '🔴 Danger zone' : runway < 12 ? '🟡 Start raising now' : '🟢 Healthy'}
          </div>
        </div>
        <div className="text-center rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-1">Raise Target</div>
          <div className="font-sans font-black text-3xl mb-1" style={{ color: '#10A37F' }}>${(actualBurn * 18 / 1000).toFixed(1)}M</div>
          <div className="font-mono text-xs text-muted">For 18 months runway</div>
        </div>
      </div>
      <p className="font-mono text-xs text-muted mt-3">Rule of thumb: raise enough for 18 months runway. Start the process at 12 months remaining.</p>
    </motion.div>
  )
}

// ─── Teaching 7: Pitch Framework ─────────────────────────────────────────────────
function PitchFramework() {
  const [active, setActive] = useState(0)
  const slides = [
    {
      num: '01', color: '#10A37F', label: 'The Problem',
      body: "Start with a problem your investors will feel viscerally. OpenAI's pitch was: 'We're building AI that benefits all of humanity and we need to control it before someone else does unsafely.' The stakes were undeniable.",
      tip: 'One slide. One sentence. Make them feel the urgency.',
    },
    {
      num: '02', color: '#7B61FF', label: 'Your Unique Solution',
      body: "What makes your approach defensible? For AI startups, this means: proprietary data, unique model architecture, world-class research team, or a specialized domain others aren't targeting.",
      tip: 'The "why us, why now, why this" must be crystal clear.',
    },
    {
      num: '03', color: '#CF6679', label: 'Technical Depth & Demo',
      body: "Investors in AI want to see it work. Live demos, benchmark comparisons, evaluation results. Anthropic's early pitches included detailed safety evals that competitors couldn't replicate. Show don't tell.",
      tip: 'Demo > deck. If you have a working product, show it first.',
    },
    {
      num: '04', color: '#FF8C00', label: 'Market and Traction',
      body: "Size the market honestly — TAM/SAM/SOM. Then show early signals: paying customers, LOIs, pilot agreements, waitlist size, GitHub stars, API call volume. Investors back momentum.",
      tip: "Any traction beats zero traction. Even a $1,000 paying customer is a proof point.",
    },
    {
      num: '05', color: '#4ADE80', label: 'Financial Model & Ask',
      body: "Show your burn rate, runway, and how funding accelerates specific milestones. 'We need $X to reach Y, which will unlock Z.' The ask must be tied to a concrete outcome, not a vague growth target.",
      tip: 'Raise enough for 18 months. Milestone-based framing is more convincing than time-based.',
    },
  ]
  const s = slides[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The AI Startup Pitch Framework</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">What Top AI Investors Actually Want to See</h3>
      <div className="flex gap-1 mb-5 flex-wrap">
        {slides.map((sl, i) => (
          <button key={sl.num} onClick={() => setActive(i)}
            className="flex-1 min-w-[60px] px-2 py-2 rounded-xl border font-mono text-xs font-bold transition-all duration-200"
            style={{
              background: active === i ? sl.color : 'var(--color-surface)',
              borderColor: active === i ? sl.color : 'var(--color-border)',
              color: active === i ? (sl.color === '#CCFF00' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>{sl.num}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${s.color}30` }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="font-mono text-3xl font-black" style={{ color: s.color, opacity: 0.7 }}>{s.num}</div>
            <div className="font-sans font-bold text-base text-primary">{s.label}</div>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{s.body}</p>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: s.color, background: `${s.color}10`, border: `1px solid ${s.color}25` }}>
            💡 {s.tip}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 7: Full Section ─────────────────────────────────────────────────────
function TeachingSection7() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'narrative', label: 'Have you crafted a one-sentence problem statement that creates urgency for any audience?' },
    { id: 'demo', label: 'Do you have a live demo or working MVP that shows — not just tells — your technical capabilities?' },
    { id: 'model', label: 'Have you built a burn rate model with 3 scenarios (base, optimistic, pessimistic)?' },
    { id: 'target', label: 'Have you identified 15–20 investors with AI portfolio track records and warm introduction paths?' },
    { id: 'runway', label: 'Is your current fundraising ask sized for 18 months of runway with a clear milestone attached?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching Header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(16,163,127,0.06) 0%, rgba(123,97,255,0.04) 100%)', border: '1px solid rgba(16,163,127,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#10A37F', boxShadow: '0 0 16px rgba(16,163,127,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#10A37F' }}>Teaching 7</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Fundraising & Finance</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          For AI-first startups like OpenAI, Anthropic, and Midjourney, raising capital is a defining challenge.
          AI companies often require significant upfront investment for research, compute, and talent —
          <strong className="text-primary"> long before revenue materializes.</strong> Understanding how to navigate this environment
          is critical to scaling your vision.
        </p>
      </div>

      {/* AI Funding Landscape */}
      <AIFundingLandscape />

      {/* Burn Rate Calculator */}
      <BurnRateCalc />

      {/* Pitch Framework */}
      <PitchFramework />

      {/* Key principles */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">The Three Fundraising Principles</div>
        <div className="space-y-4">
          {[
            { icon: <TrendingUp size={16} style={{ color: '#10A37F' }} />, color: '#10A37F', title: 'AI Is Capital Intensive', body: "Compute and talent costs are 3–10× higher than typical SaaS. Plan for larger raises and longer lead times. OpenAI spent $540M on compute in 2022 before launching ChatGPT publicly. Model your GPU costs from day one." },
            { icon: <Target size={16} style={{ color: '#7B61FF' }} />, color: '#7B61FF', title: 'Showcase Technical Edge', body: "Investors look for defensibility: unique models, proprietary training data, or world-class research teams. Anthropic's Constitutional AI safety approach was both a technical differentiator and a fundraising narrative. Your moat must be demonstrable, not just claimed." },
            { icon: <Lightbulb size={16} style={{ color: '#CF6679' }} />, color: '#CF6679', title: 'Adapt to Market Cycles', body: "AI fundraising markets are cyclical. When capital tightens, shift to capital efficiency and customer traction. Midjourney was profitable with no VC funding — a rare and powerful fundraising position. Never raise from a position of desperation." },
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
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Are You Ready to Fundraise?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. Investors see hundreds of pitches. These five separate the prepared founders from the rest.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(16,163,127,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(16,163,127,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#10A37F' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">🚀</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">You're ready to start your raise.</div>
              <div className="font-mono text-xs text-muted">Now build your target investor list, warm up intros, and practice your demo until it's flawless.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} item{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining — underprepared fundraises waste months and dilute your cap table unnecessarily.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Key Takeaways */}
      <div className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(16,163,127,0.06), rgba(16,163,127,0.02))', border: '1px solid rgba(16,163,127,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "AI fundraising is both an opportunity and a challenge: the capital is there, but expectations are higher than ever.",
            "Build a compelling vision, demonstrate technical credibility, and model your financial needs with precision.",
            "The best founders combine ambition with discipline — raising enough to scale, but always ready to adapt as the market shifts.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#10A37F' }}>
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

// ─── Main Chapter 7 Reader ────────────────────────────────────────────────────────
export default function Chapter7Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#FF00BF' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch7-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#FF00BF' }}>Chapter 07</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Second to None</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">20 min read</span>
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
            <div className="section-label">Second to None</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Winning Without<br />Being First
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Lyft, Facebook, Netflix, and Warby Parker all entered markets that already had leaders.
              None of them were first. All of them won. Here's how.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={32} suffix="%" label="Lyft US market share" color="#FF00BF" />
              <AnimatedStat end={3} suffix="B+ users" label="Facebook (not first)" color="#1877F2" />
              <AnimatedStat end={260} suffix="M subs" label="Netflix vs Blockbuster" color="#E50914" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── THE MYTH ──────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="section-label">The Myth</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">First-Mover Advantage Is Mostly a Story</h2>
            <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Startup lore loves the pioneer — the company that blazes a trail and captures all the rewards.
              But the modern unicorn list tells a different story. Many of the world's most successful startups
              were "second movers," learning from their predecessors to carve out their own path.
            </p>
            <PullQuote quote="Everyone loves to claim they're the pioneers. But is being first always the key to success? The best strategy is often a mix of innovation, agility, and relentless customer focus."
              color="#FF00BF" />
          </motion.div>

          <SecondMoverTimeline />

          <div className="border-t border-border my-16" />

          {/* ── LYFT ──────────────────────────────────── */}
          <CompanyHeader emoji="🎀" name="Lyft" year="San Francisco · 2012"
            tagline="Entered 3 years after Uber. Captured 32% of the market. Here's how brand beats timing." color="#FF00BF" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            When Uber redefined urban transportation, it seemed the ridesharing market was spoken for.
            But Lyft proved you don't have to be first — or the only — to build a thriving business.
            The pink mustaches, in-app tipping, and "your friend with a car" positioning resonated with
            riders who wanted something <strong className="text-primary">warmer than Uber's aggressive, corporate image.</strong>
          </p>

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Lyft watched Uber's regulatory battles and PR missteps, then positioned itself as the ethical,
            collaborative alternative. It introduced features like in-app tipping before Uber, and diversified
            into bikes, scooters, and advertising — steadily increasing its share of the U.S. market without
            ever claiming to have invented ride-sharing.
          </p>

          <LyftUberChart />

          <TranslatorNote color="#FF00BF"
            note="At Microsoft, we learned this lesson from Google in search and Apple in music. Both markets had established leaders (Yahoo/Alta Vista, and Napster/iTunes). Microsoft entered both and failed — largely because we tried to fight the leader on the leader's terms rather than finding our own differentiated position. Lyft succeeded where Microsoft failed because they identified where Uber's brand created repulsion (aggressive culture, surge pricing perception, safety concerns) and built their entire identity as the antidote. You can't win by being a slightly better version of the incumbent. You win by being a different kind of product for a different kind of person." />

          <div className="border-t border-border my-16" />

          {/* ── FACEBOOK ──────────────────────────────── */}
          <CompanyHeader emoji="👤" name="Facebook" year="Cambridge · 2004"
            tagline="Not first. Not second. Just best. The execution story that killed MySpace." color="#1877F2" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Before Facebook, there was Friendster, MySpace, and a slew of social networks — each with millions
            of users and early buzz. But Facebook, launched in 2004, wasn't first. It was simply better at
            execution. Facebook's clean design, real-name policy, and exclusivity created a more authentic,
            engaging environment. As MySpace grew cluttered and spam-ridden,{' '}
            <strong className="text-primary">Facebook kept its product simple and addictive.</strong>
          </p>

          <PullQuote quote="You don't have to invent the category. You just have to build the best product for the largest audience."
            color="#1877F2" />

          <FacebookExpansion />

          <TranslatorNote color="#1877F2"
            note="Facebook's staged rollout is one of the most masterful GTM strategies in tech history — and it's completely counter-intuitive. In a world obsessed with growth hacking and rapid user acquisition, Zuckerberg deliberately slowed expansion. The result: each new campus felt like an exclusive launch, generating organic word-of-mouth that no marketing budget could replicate. Compare this to MySpace, which opened to everyone immediately and became a spam- and harassment-riddled mess by 2006. 'Quality of network' is a real metric, and Facebook's controlled expansion was its way of maintaining NPS before NPS existed as a concept." />

          <div className="border-t border-border my-16" />

          {/* ── NETFLIX ───────────────────────────────── */}
          <CompanyHeader emoji="🎬" name="Netflix" year="Los Gatos · 1997"
            tagline="Entered 12 years after Blockbuster. Beat them with business model innovation, not content." color="#E50914" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Blockbuster dominated video rentals. Netflix entered the market in 1997, mailing DVDs with no late fees.
            Netflix's real breakthrough was relentless focus on convenience and customer experience: personalized
            recommendations, a queueing system, and eventually its pivot to streaming.
          </p>

          <PullQuote quote="You don't have to be first to market. You have to be first to adapt when the market changes."
            color="#E50914" />

          <NetflixBlockbuster />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            While Blockbuster clung to late fees and physical stores, Netflix embraced digital transformation —
            original content, data-driven personalization, seamless streaming. Blockbuster filed for bankruptcy
            in 2010. Netflix now has 260M+ subscribers. <strong className="text-primary">A 12-year head start meant nothing.</strong>
          </p>

          <TranslatorNote color="#E50914"
            note="Netflix CEO Reed Hastings famously offered to sell Netflix to Blockbuster for $50M in 2000. Blockbuster declined. This is the canonical case study in 'incumbent's dilemma': Blockbuster's late fees generated $800M/year in revenue. To compete with Netflix's no-late-fee model, they'd have to cannibalize their own most profitable line. This is why incumbents almost always lose to new entrants — the new entrant has nothing to protect. Netflix had no $800M late fee revenue to defend. Blockbuster did. Whenever you're competing with an incumbent, find the thing they're most afraid to change. That's your wedge." />

          <div className="border-t border-border my-16" />

          {/* ── WARBY PARKER ──────────────────────────── */}
          <CompanyHeader emoji="👓" name="Warby Parker" year="Philadelphia · 2010"
            tagline="Didn't invent eyeglasses. Invented the home try-on. Disruption via business model, not technology." color="#4F43C8" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            The eyeglasses industry was crowded with in-store retailers long before Warby Parker arrived.
            But by moving sales online and offering home try-ons, Warby Parker reimagined the buying experience.
            They learned from traditional retailers' weaknesses — high prices, inconvenient shopping, lack of
            transparency — and built a DTC model that won a new generation of buyers.
          </p>

          <PullQuote quote="Second movers can win by addressing pain points the incumbents ignore — and by meeting customers where they are."
            color="#4F43C8" />

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="my-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: '💻', label: 'Online-First', detail: 'No retail overhead → lower prices. $95 vs $300+ at LensCrafters for comparable frames.', color: '#4F43C8' },
              { icon: '🕶️', label: 'Home Try-On', detail: 'Ship 5 frames. Keep 5 days. Buy 1. Zero risk trial removed the #1 barrier to online eyewear.', color: '#6C5DD3' },
              { icon: '💛', label: 'Brand Mission', detail: '"Buy a pair, give a pair." Social mission built loyalty that no luxury eyewear brand could replicate.', color: '#4ADE80' },
            ].map((c) => (
              <div key={c.label} className="rounded-xl border border-border p-5" style={{ background: 'var(--color-surface)' }}>
                <div className="text-2xl mb-3">{c.icon}</div>
                <div className="font-sans font-bold text-sm text-primary mb-2">{c.label}</div>
                <p className="font-body text-xs leading-5 text-muted">{c.detail}</p>
              </div>
            ))}
          </motion.div>

          <div className="border-t border-border my-16" />

          {/* ── 5 STRATEGIES ──────────────────────────── */}
          <SecondMoverStrategies />

          <div className="border-t border-border my-16" />

          {/* ── TEACHING 7 ────────────────────────────── */}
          <TeachingSection7 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(255,0,191,0.05)', border: '1px solid rgba(255,0,191,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="You don't have to reinvent the wheel — just make it roll smoother."
              color="#FF00BF" />
            <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              You don't have to be first or only to win. Coming second — or even third — can be a strategic
              advantage if you learn, adapt, and focus on what truly matters to customers.
              The startup world rewards those who execute best, not just those who arrive first.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { q: 'How can I differentiate?', a: 'Find the angle the incumbent can\'t take without hurting themselves.', color: '#FF00BF' },
                { q: 'What can I learn from predecessors?', a: 'Their failures are your free education. Their customers are your focus group.', color: '#1877F2' },
                { q: 'Where are users underserved?', a: 'The first mover solved the biggest problem. You solve the next biggest one.', color: '#4ADE80' },
              ].map((t) => (
                <div key={t.q} className="rounded-xl p-4 border border-border" style={{ background: 'var(--color-surface)' }}>
                  <div className="font-mono text-xs font-bold mb-2" style={{ color: t.color }}>{t.q}</div>
                  <p className="font-body text-xs leading-5 text-muted">{t.a}</p>
                </div>
              ))}
            </div>
            <p className="font-body text-sm leading-7 text-muted">
              The race isn't always to the swiftest — it's to the <strong className="text-primary">smartest, the scrappiest, and the most relentless</strong> in serving real needs.
            </p>
          </motion.div>

          {/* ── NEXT CHAPTER ──────────────────────────── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
            <button onClick={handleClose} className="btn-ghost text-sm"><ArrowLeft size={14} /> Back to All Chapters</button>
            <div className="text-center sm:text-right">
              <div className="font-mono text-xs text-muted mb-1">Up Next</div>
              {onNavigate ? (
                <button onClick={onNavigate} className="font-sans font-bold text-sm text-blue hover:underline transition-all">
                  Chapter 08: Vertical Integration →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 08: Vertical Integration</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Amazon, Tesla &amp; Warby Parker — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
