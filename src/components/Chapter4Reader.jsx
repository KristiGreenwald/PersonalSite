import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, DollarSign, Code2, Layers } from 'lucide-react'

// ─── Shared helpers ──────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#635BFF', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#635BFF' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#635BFF' }) {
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

// ─── Stripe: Seven Lines Code Block ──────────────────────────────────────────────
function SevenLinesDemo() {
  const lines = [
    { num: 1,  token: 'import', rest: " stripe from 'stripe';",             color: '#F22F46' },
    { num: 2,  token: 'const',  rest: " stripe = Stripe(",                   color: '#635BFF' },
    { num: 3,  token: '',       rest: "  'sk_live_your_key_here'",            color: '#4ADE80' },
    { num: 4,  token: ');',     rest: '',                                     color: '#635BFF' },
    { num: 5,  token: 'await',  rest: ' stripe.paymentIntents.create({',     color: '#635BFF' },
    { num: 6,  token: '',       rest: "  amount: 2000, currency: 'usd'",     color: '#00B2A9' },
    { num: 7,  token: '});',    rest: ' // done.',                            color: '#635BFF' },
  ]
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border overflow-hidden" style={{ background: 'var(--color-surface-2)' }}>
      <div className="flex items-center gap-2 px-5 py-3 border-b border-border" style={{ background: 'var(--color-surface-3)' }}>
        <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
        <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-70" />
        <div className="w-3 h-3 rounded-full bg-green-400 opacity-70" />
        <span className="font-mono text-xs text-muted ml-2">stripe_payment.js — The Famous Seven Lines</span>
      </div>
      <div className="p-5">
        {lines.map((line, i) => (
          <motion.div key={line.num} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="flex gap-4 font-mono text-sm leading-7">
            <span className="text-muted w-4 flex-shrink-0 text-right">{line.num}</span>
            <span>
              {line.token && <span style={{ color: line.color }}>{line.token}</span>}
              <span style={{ color: 'rgb(var(--text-primary) / 0.75)' }}>{line.rest}</span>
            </span>
          </motion.div>
        ))}
      </div>
      <div className="px-5 pb-4">
        <span className="font-mono text-xs px-2 py-1 rounded" style={{ background: 'rgba(99,91,255,0.12)', color: '#635BFF', border: '1px solid rgba(99,91,255,0.25)' }}>
          7 lines. Live payments. No merchant account required.
        </span>
      </div>
    </motion.div>
  )
}

// ─── Stripe Revenue Calculator ────────────────────────────────────────────────────
function StripeRevenueCalc() {
  const [gmv, setGmv] = useState(10000)
  const fee = 0.029
  const fixed = 0.30
  const txPerMonth = Math.round(gmv / 75) // avg order ~$75
  const stripeRev = (gmv * fee + txPerMonth * fixed).toFixed(2)
  const competitorSetup = 500
  const competitorMonthly = 99
  const competitorTotal = (competitorSetup + competitorMonthly + gmv * 0.025).toFixed(2)

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Stripe Revenue Calculator</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">See Why Developers Chose Stripe</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">Drag to set monthly sales volume. Compare Stripe vs legacy processors.</p>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs text-muted">Monthly Sales Volume (GMV)</span>
          <span className="font-mono text-sm font-bold" style={{ color: '#635BFF' }}>${gmv.toLocaleString()}</span>
        </div>
        <input type="range" min="1000" max="500000" step="1000" value={gmv}
          onChange={(e) => setGmv(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(to right, #635BFF 0%, #635BFF ${(gmv / 500000) * 100}%, var(--color-surface-3) ${(gmv / 500000) * 100}%, var(--color-surface-3) 100%)` }}
        />
        <div className="flex justify-between mt-1">
          <span className="font-mono text-xs text-muted">$1K</span>
          <span className="font-mono text-xs text-muted">$500K</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface-3)' }}>
          <div className="font-mono text-xs text-muted mb-2">Legacy Processor</div>
          <div className="font-sans font-black text-2xl text-muted mb-1">${parseFloat(competitorTotal).toLocaleString()}</div>
          <div className="font-mono text-xs text-muted leading-4">$500 setup + $99/mo + 2.5% per tx</div>
          <div className="font-mono text-xs mt-2 text-muted">Plus: 3–6 week setup time</div>
        </div>
        <div className="rounded-xl border p-4" style={{ borderColor: 'rgba(99,91,255,0.35)', background: 'rgba(99,91,255,0.06)' }}>
          <div className="font-mono text-xs mb-2" style={{ color: '#635BFF' }}>Stripe</div>
          <div className="font-sans font-black text-2xl mb-1" style={{ color: '#635BFF' }}>${parseFloat(stripeRev).toLocaleString()}</div>
          <div className="font-mono text-xs text-muted leading-4">2.9% + 30¢ per transaction</div>
          <div className="font-mono text-xs mt-2" style={{ color: '#4ADE80' }}>Setup time: 7 minutes</div>
        </div>
      </div>
      <p className="font-mono text-xs text-muted mt-4">≈ {txPerMonth.toLocaleString()} transactions/month assumed at avg $75 order value.</p>
    </motion.div>
  )
}

// ─── Twilio Pay-As-You-Go Simulator ──────────────────────────────────────────────
function TwilioCostSim() {
  const [smsCount, setSmsCount] = useState(1000)
  const [callMins, setCallMins] = useState(500)
  const smsCost = (smsCount * 0.0079).toFixed(2)
  const callCost = (callMins * 0.013).toFixed(2)
  const total = (parseFloat(smsCost) + parseFloat(callCost)).toFixed(2)

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Twilio Pay-As-You-Go</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">No Contract. No Minimum. Just Use It.</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        0.79¢ per SMS · 1.3¢ per call minute. Adjust to see your real cost — no sales call required.
      </p>
      <div className="space-y-5 mb-6">
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-mono text-xs text-muted">SMS messages / month</span>
            <span className="font-mono text-sm font-bold" style={{ color: '#F22F46' }}>{smsCount.toLocaleString()}</span>
          </div>
          <input type="range" min="0" max="100000" step="500" value={smsCount}
            onChange={(e) => setSmsCount(parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, #F22F46 0%, #F22F46 ${(smsCount / 100000) * 100}%, var(--color-surface-3) ${(smsCount / 100000) * 100}%, var(--color-surface-3) 100%)` }}
          />
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-mono text-xs text-muted">Call minutes / month</span>
            <span className="font-mono text-sm font-bold" style={{ color: '#F22F46' }}>{callMins.toLocaleString()}</span>
          </div>
          <input type="range" min="0" max="50000" step="100" value={callMins}
            onChange={(e) => setCallMins(parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, #F22F46 0%, #F22F46 ${(callMins / 50000) * 100}%, var(--color-surface-3) ${(callMins / 50000) * 100}%, var(--color-surface-3) 100%)` }}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'SMS Cost', value: `$${smsCost}`, color: '#F22F46' },
          { label: 'Call Cost', value: `$${callCost}`, color: '#F22F46' },
          { label: 'Total / Month', value: `$${total}`, color: '#4ADE80' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border p-3 text-center" style={{ background: 'var(--color-surface)' }}>
            <div className="font-mono text-xs text-muted mb-1">{s.label}</div>
            <div className="font-sans font-black text-xl" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">No setup fee · No monthly minimum · Cancel anytime · Same pricing for a 1-person startup or a Fortune 500.</p>
    </motion.div>
  )
}

// ─── Plaid Fintech Network ────────────────────────────────────────────────────────
function PlaidNetwork() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const apps = [
    { name: 'Venmo', size: 'large', color: '#00B2A9' },
    { name: 'Robinhood', size: 'large', color: '#00C805' },
    { name: 'Coinbase', size: 'large', color: '#0052FF' },
    { name: 'Betterment', size: 'med', color: '#00B2A9' },
    { name: 'Chime', size: 'med', color: '#00C9A7' },
    { name: 'Dave', size: 'med', color: '#00B2A9' },
    { name: 'SoFi', size: 'sm', color: '#00B2A9' },
    { name: 'Acorns', size: 'sm', color: '#00A86B' },
    { name: '+ 12K more', size: 'sm', color: '#555' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Plaid's Fintech Network</div>
      <p className="font-body text-xs text-muted mb-2 leading-5">
        Every major fintech app runs on Plaid's infrastructure. Plaid is invisible to end users — and everywhere at once.
      </p>

      {/* Central node + spokes */}
      <div className="flex flex-col items-center py-4">
        <motion.div initial={{ scale: 0 }} animate={animated ? { scale: 1 } : { scale: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-2xl flex items-center justify-center font-sans font-black text-white text-sm mb-6"
          style={{ background: '#00B2A9', boxShadow: '0 0 32px rgba(0,178,169,0.4)' }}>
          Plaid API
        </motion.div>
        <div className="w-full h-px mb-4" style={{ background: 'var(--color-border-bright)' }} />
        <div className="flex flex-wrap justify-center gap-2">
          {apps.map((app, i) => (
            <motion.div key={app.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={animated ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 300 }}
              className="rounded-lg px-3 py-1.5 font-mono text-xs font-bold border"
              style={{ color: app.color, background: `${app.color}10`, borderColor: `${app.color}30` }}>
              {app.name}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        {[
          { val: '12K+', label: 'Apps connected' },
          { val: '200M', label: 'Bank accounts' },
          { val: '$13.4B', label: '2021 valuation' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-sans font-black text-xl mb-0.5" style={{ color: '#00B2A9' }}>{s.val}</div>
            <div className="font-mono text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── API Economy Growth Chart ─────────────────────────────────────────────────────
function APIEconomyChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const companies = [
    { name: 'Stripe', val: '$95B', pct: 100, color: '#635BFF' },
    { name: 'Twilio', val: '$54B', pct: 57, color: '#F22F46' },
    { name: 'Plaid', val: '$13.4B', pct: 14, color: '#00B2A9' },
    { name: 'SendGrid', val: '$2B', pct: 2, color: '#1A82E2' },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The API Economy — Peak Valuations</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Infrastructure is the highest-leverage bet in tech. These companies are invisible to end users — and worth billions because of it.
      </p>
      <div className="space-y-4">
        {companies.map((c, i) => (
          <div key={c.name}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.name}</span>
              <span className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.val}</span>
            </div>
            <div className="h-4 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: c.color }}
                initial={{ width: 0 }} animate={animated ? { width: `${c.pct}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay: i * 0.15 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">Combined: ~$165B in value created by companies that developers use but end users never see by name.</p>
    </motion.div>
  )
}

// ─── Teaching 4: Pricing Model Comparison ────────────────────────────────────────
function PricingModelComparison() {
  const [activeModel, setActiveModel] = useState('usage')

  const models = {
    usage: {
      label: 'Usage-Based',
      color: '#635BFF',
      companies: 'Stripe, Twilio, AWS',
      pros: ['Aligns with customer growth', 'Low-friction to start', 'Zero lock-in fear', 'Scales automatically'],
      cons: ['Unpredictable revenue', 'Hard to forecast at scale', 'Requires usage tracking infra'],
      example: 'Stripe: 2.9% + 30¢ per transaction. Zero monthly fee.',
    },
    tiered: {
      label: 'Tiered / Feature-Based',
      color: '#F22F46',
      companies: 'SendGrid, HubSpot, Salesforce',
      pros: ['Predictable MRR', 'Clear upgrade path', 'Easy to communicate value', 'Works for feature differentiation'],
      cons: ['Feels arbitrary to customers', 'Forces customers into wrong tier', 'Complex to manage at scale'],
      example: 'SendGrid: Free → $19.95 → $89.95 based on email volume.',
    },
    flat: {
      label: 'Flat-Rate / Per Seat',
      color: '#00B2A9',
      companies: 'Basecamp, Slack (per seat), Linear',
      pros: ['Simple to understand', 'Predictable for customers', 'No surprise bills', 'Easy to budget'],
      cons: ['Leaves money on table at scale', 'Under-charges power users', 'Over-charges light users'],
      example: 'Basecamp: $99/month flat — unlimited users, unlimited projects.',
    },
  }

  const m = models[activeModel]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Pricing Model Comparison</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">Choose Your Monetization Architecture</h3>

      <div className="flex gap-2 mb-6 flex-wrap">
        {Object.entries(models).map(([key, val]) => (
          <button key={key} onClick={() => setActiveModel(key)}
            className="px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: activeModel === key ? val.color : 'var(--color-surface)',
              borderColor: activeModel === key ? val.color : 'var(--color-border)',
              color: activeModel === key ? '#fff' : 'rgb(var(--text-primary) / 0.6)',
            }}>{val.label}</button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeModel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div className="font-mono text-xs text-muted mb-4">Used by: <span style={{ color: m.color }}>{m.companies}</span></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
              <div className="font-mono text-xs font-bold mb-3" style={{ color: '#4ADE80' }}>Advantages</div>
              <ul className="space-y-2">
                {m.pros.map((p) => (
                  <li key={p} className="flex gap-2 items-start">
                    <span style={{ color: '#4ADE80' }} className="flex-shrink-0 mt-0.5">✓</span>
                    <span className="font-body text-xs leading-4 text-muted">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
              <div className="font-mono text-xs font-bold mb-3 text-muted">Watch Outs</div>
              <ul className="space-y-2">
                {m.cons.map((c) => (
                  <li key={c} className="flex gap-2 items-start">
                    <span className="text-muted flex-shrink-0 mt-0.5">–</span>
                    <span className="font-body text-xs leading-4 text-muted">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: m.color, background: `${m.color}10`, border: `1px solid ${m.color}25` }}>
            Real example: {m.example}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 4: Premium Upsell Stack ────────────────────────────────────────────
function UpsellStack() {
  const layers = [
    { label: 'Core API (Free / Basic)', detail: 'Get developers building. Zero friction.', color: '#635BFF', width: '100%' },
    { label: 'Standard Tier', detail: 'Volume pricing, basic analytics, email support', color: '#7B74FF', width: '80%' },
    { label: 'Growth Tier', detail: 'Fraud detection, advanced reporting, priority support', color: '#00B2A9', width: '55%' },
    { label: 'Enterprise / Custom', detail: 'SLAs, dedicated infra, custom contracts, security reviews', color: '#4ADE80', width: '30%' },
  ]
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Premium Upsell Stack</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        API-first companies start with a free or low-cost core — then layer on premium features as customers grow. Each layer solves a real pain point at a bigger scale.
      </p>
      <div className="space-y-3">
        {layers.map((l, i) => (
          <motion.div key={l.label} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>{l.label}</span>
            </div>
            <div className="h-10 rounded-xl overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-xl flex items-center px-4"
                style={{ background: l.color, width: l.width }}
                initial={{ width: 0 }} whileInView={{ width: l.width }} viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.15 }}>
                <span className="font-body text-xs text-white truncate">{l.detail}</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 4: Full Section ─────────────────────────────────────────────────────
function TeachingSection4() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'value', label: "What's the core value unit your API delivers? (transactions, messages, emails, API calls)" },
    { id: 'simple', label: 'Is your pricing simple enough to understand in 30 seconds — no docs required?' },
    { id: 'scale', label: 'Does your pricing scale naturally with your customers\' growth?' },
    { id: 'upsell', label: 'Have you identified 2–3 premium features that solve real pain at larger scale?' },
    { id: 'public', label: 'Is your pricing published publicly — no sales call to get a quote?' },
  ]

  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      {/* Teaching Header */}
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(99,91,255,0.06) 0%, rgba(0,178,169,0.04) 100%)', border: '1px solid rgba(99,91,255,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#635BFF', boxShadow: '0 0 16px rgba(99,91,255,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#635BFF' }}>Teaching 4</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Monetization & Pricing</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          For API-first companies, pricing isn't just a revenue lever — it's a core part of the product experience
          and a strategic moat. Stripe, Twilio, and SendGrid turned technical infrastructure into billion-dollar
          businesses by making their pricing as <strong className="text-primary">simple, transparent, and developer-friendly</strong> as their APIs.
        </p>
      </div>

      {/* Why API Pricing Is Unique */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Why API Pricing Is Different</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-6">The Three Pillars of API Monetization</h3>
        <div className="space-y-3">
          {[
            { icon: <DollarSign size={16} className="text-blue" />, color: '#635BFF', title: 'Usage-Based Revenue', body: 'Customers pay for what they use — transactions, messages, API calls. This aligns your incentives perfectly: as your customers grow, you grow with them. No artificial caps, no billing anxiety.' },
            { icon: <Layers size={16} style={{ color: '#F22F46' }} />, color: '#F22F46', title: 'Alignment with Customer Success', body: "When your customers succeed, you succeed. Stripe processes more payments when Shopify sells more. Twilio sends more messages when Uber has more rides. The business model IS the growth strategy." },
            { icon: <Code2 size={16} style={{ color: '#00B2A9' }} />, color: '#00B2A9', title: 'Low-Friction Onboarding', body: 'Transparent, self-serve pricing lets developers start building without sales calls. No setup fees, no minimums, no negotiations. The first API call should never require approval from a procurement team.' },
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

      {/* Pricing Model Comparison */}
      <PricingModelComparison />

      {/* Upsell Stack */}
      <UpsellStack />

      {/* Framework */}
      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Pricing Design Framework</div>
        <h3 className="font-sans font-bold text-xl text-primary mb-6">Four Questions Before You Set a Price</h3>
        <div className="space-y-4">
          {[
            {
              num: '01', color: '#635BFF', title: "What's Your Core Value Unit?",
              body: "Transactions? Messages? Data processed? API calls? Find the single metric that correlates most tightly with the value your customers receive. That's your pricing lever.",
              example: 'Stripe → transactions | Twilio → messages & minutes | SendGrid → emails sent',
            },
            {
              num: '02', color: '#7B74FF', title: 'Can You Explain It in 30 Seconds?',
              body: "If your pricing requires a spreadsheet to understand, you've failed. Stripe's '2.9% + 30¢' fits on a t-shirt. If a developer can't calculate their bill in their head, simplify.",
              example: 'Stripe pricing page: one number. No asterisks. No footnotes.',
            },
            {
              num: '03', color: '#00B2A9', title: 'Where Are Your Premium Upsell Moments?',
              body: "Think about the exact moment a customer's needs outgrow your free tier. That's your natural upgrade prompt — fraud detection for high-value merchants, volume discounts for high-growth teams.",
              example: 'Stripe → Radar (fraud) | Twilio → phone number masking | SendGrid → dedicated IPs',
            },
            {
              num: '04', color: '#4ADE80', title: 'Start Simple, Iterate Fast',
              body: "Stripe launched with a single pricing tier. Twilio started with a price sheet that fit on one page. Get to market with simple pricing — complexity can come later when you understand your customers better.",
              example: 'Perfect is the enemy of live. Ship the simple version first.',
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
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Is Your Pricing Model Ready?</h3>
        <p className="font-body text-xs text-muted mb-6 leading-5">
          Check each honestly. The best API pricing feels inevitable — not invented.
        </p>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(99,91,255,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(99,91,255,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#635BFF' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">💰</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your pricing is developer-ready.</div>
              <div className="font-mono text-xs text-muted">Now publish it publicly. Pricing page transparency is a competitive advantage.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} item{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining
                — great API pricing requires all five to be true.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lessons */}
      <div className="mb-8">
        <div className="section-label">Lessons from the Field</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { num: '01', color: '#635BFF', title: 'Start Simple, Iterate Fast', body: "Stripe launched with a single pricing tier. Complexity came later, only after listening to customers. Don't over-engineer your first pricing model." },
            { num: '02', color: '#F22F46', title: 'Transparency Builds Trust', body: 'Twilio and Stripe both publish pricing publicly. No sales calls to get a quote. This is a deliberate trust-building mechanism, not an oversight.' },
            { num: '03', color: '#00B2A9', title: 'Experiment Relentlessly', body: 'SendGrid tested free tiers, volume discounts, and feature bundles to find the right mix. Your first pricing will be wrong. Build in room to iterate.' },
            { num: '04', color: '#4ADE80', title: 'Value-Based Upsells', body: 'All three companies layered premium features onto a simple core. The upgrade should solve a real pain — not feel like a paywall.' },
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
        style={{ background: 'linear-gradient(135deg, rgba(99,91,255,0.06), rgba(99,91,255,0.02))', border: '1px solid rgba(99,91,255,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "The best API-first companies make pricing a product feature, not an afterthought — as simple and transparent as the API itself.",
            "Usage-based and transparent pricing models align your success with your customers' growth. When they win, you win.",
            "Start simple, listen to your users, and iterate — your pricing model should evolve as your product and market mature.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#635BFF' }}>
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

// ─── Main Chapter 4 Reader ────────────────────────────────────────────────────────
export default function Chapter4Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#635BFF' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      {/* Header */}
      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch4-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#635BFF' }}>Chapter 04</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">API-First Startups</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">19 min read</span>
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
            <div className="section-label">API-First Startups</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              The Invisible<br />Engines
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              How Stripe, Twilio, and Plaid built billion-dollar businesses by becoming the
              infrastructure of the internet — companies you never see, but can't live without.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={95} suffix="B" prefix="$" label="Stripe Peak Val." color="#635BFF" />
              <AnimatedStat end={250} suffix="K+" label="Twilio Dev Accounts" color="#F22F46" />
              <AnimatedStat end={12} suffix="K+ apps" label="Built on Plaid" color="#00B2A9" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── STRIPE ────────────────────────────────── */}
          <CompanyHeader emoji="💳" name="Stripe" year="Palo Alto · 2010"
            tagline="Payments in seven lines. The infrastructure of modern commerce." color="#635BFF" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2010, Patrick and John Collison were staring at a problem that had stumped Silicon Valley for years:
            accepting payments online was a nightmare. Developers had to navigate bank approvals, merchant accounts,
            and clunky legacy systems. <strong className="text-primary">"It was like trying to build a skyscraper on a swamp,"</strong> Patrick joked.
          </p>

          <PullQuote quote="Developers are the new kingmakers. If you win them, you win the future."
            author="John Collison, Stripe Co-founder" color="#635BFF" />

          <SevenLinesDemo />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Stripe's legendary "seven lines" demo became startup lore. Patrick would show founders how to accept
            payments with seven lines of code — not just a technical feat, but a psychological one. Early adopters
            like Lyft and Kickstarter spread the word through developer forums and hackathons.
          </p>

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In the early days, Patrick personally answered support emails at all hours. "One customer wrote in at
            4 a.m. with a bug. Patrick fixed it and replied before sunrise," recalled an early engineer.
            <strong className="text-primary"> This obsessive support culture became part of Stripe's DNA.</strong>
          </p>

          <StripeRevenueCalc />

          <TranslatorNote color="#635BFF"
            note="At Microsoft, launching a new payment feature required 6-month procurement cycles, compliance reviews, and bank partnerships that took a year to negotiate. Stripe eliminated every one of those steps for the startup ecosystem. This is the anti-Microsoft model: instead of selling to enterprise IT, you sell to individual developers who report to nobody but their own judgment. 'Developer-first' isn't a marketing positioning — it's an entire GTM strategy. Stripe proved that the fastest path to enterprise contracts is through the engineers who already love your product." />

          <div className="border-t border-border my-16" />

          {/* ── TWILIO ────────────────────────────────── */}
          <CompanyHeader emoji="📞" name="Twilio" year="San Francisco · 2008"
            tagline="Adding voice and SMS to any app — with a single API call." color="#F22F46" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2008, Jeff Lawson noticed something odd: adding a simple "click-to-call" button required weeks of
            telecom negotiations and mountains of paperwork. <strong className="text-primary">"It was like trying to send a text message with
            a carrier pigeon,"</strong> Lawson quipped. Twilio's answer: an API that let developers add voice, SMS, and
            video to any app with a few lines of code. Pay-as-you-go. No contracts. No minimums.
          </p>

          <PullQuote quote="We wanted to show that anyone could build with Twilio. If you can write a line of code, you can talk to the world."
            author="Jeff Lawson, Twilio CEO" color="#F22F46" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Twilio's TechCrunch50 launch was a masterclass in developer marketing: Lawson demoed live code on stage,
            sending a text message to the audience in real time. The team had a quirky office tradition — a bright red
            phone connected to their own API. Every time a customer made their first successful API call, the phone
            rang. The whole team cheered.
          </p>

          <TwilioCostSim />

          <TranslatorNote color="#F22F46"
            note="Twilio's hackathon strategy is one of the most underrated GTM playbooks in tech history. Sending engineers to hand out t-shirts and free credits at developer events costs almost nothing compared to a traditional salesforce — but creates exactly the same outcome: product in the hands of builders who will advocate for it internally. Every enterprise Twilio contract was signed by a procurement team, but it was approved by developers who were already hooked. This is the 'inside-out' enterprise model: win the individual contributors, and the contracts follow." />

          <div className="border-t border-border my-16" />

          {/* ── PLAID ─────────────────────────────────── */}
          <CompanyHeader emoji="🏦" name="Plaid" year="San Francisco · 2012"
            tagline="The invisible plumbing connecting every fintech app to every bank." color="#00B2A9" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Zach Perret and William Hockey were building a personal finance app when they hit a wall: connecting to
            users' bank accounts was a nightmare. Every bank had a different system, built for a pre-internet world.
            Their pivot? Build the "plumbing" that would connect apps to banks — securely, reliably, and with a
            developer-friendly API. Thus, <strong className="text-primary">Plaid was born.</strong>
          </p>

          <PullQuote quote="We became the connective tissue of fintech. Every time you move money digitally, there's a good chance Plaid is involved."
            author="William Hockey, Plaid Co-founder" color="#00B2A9" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Plaid's early days were scrappy — reverse-engineering bank websites, building integrations one by one.
            "We spent nights writing code to mimic how a human would log in to a bank account," Perret recalled.
            "It was duct tape and hope." Their big break came when Venmo, Robinhood, and Coinbase all adopted the API.
            Suddenly, every hot fintech startup needed Plaid.
          </p>

          <PlaidNetwork />

          <TranslatorNote color="#00B2A9"
            note="Plaid's reverse-engineering approach — screen-scraping bank websites before formal API partnerships existed — is a perfect example of 'do things that don't scale.' They did dirty work to prove demand, then used that proof to negotiate proper bank partnerships. At Microsoft, I worked on identity and security infrastructure that took years of bank partnership negotiations to unlock. Plaid did it in months by embracing technical debt as a feature. The lesson: regulatory compliance standards are a moat — but you can cross the moat with duct tape while you build the bridge." />

          <div className="border-t border-border my-16" />

          {/* ── API ECONOMY CHART ─────────────────────── */}
          <APIEconomyChart />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '💳', company: 'Stripe', color: '#635BFF', pivot: 'Almost built a consumer payments app',
                  detail: 'The team nearly launched a consumer-facing product before deciding that infrastructure — not consumer apps — was where they could create the most leverage.' },
                { emoji: '📞', company: 'Twilio', color: '#F22F46', pivot: 'Considered building its own hardware',
                  detail: 'Early discussions included building physical telecom hardware before Lawson made the call that pure software APIs were the future of developer communications.' },
                { emoji: '🏦', company: 'Plaid', color: '#00B2A9', pivot: 'Tried to build a consumer budgeting tool',
                  detail: 'The original idea was a personal finance app — not an API. The pivot to pure B2B infrastructure came only after realizing the plumbing was more valuable than the app.' },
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

          {/* ── TEACHING 4 ────────────────────────────── */}
          <TeachingSection4 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(99,91,255,0.05)', border: '1px solid rgba(99,91,255,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="If we do our job right, Stripe disappears into the background, and our customers become the stars."
              author="Patrick Collison, Stripe CEO" color="#635BFF" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              API-first startups are the quiet engines powering the modern internet. They turn complexity into simplicity,
              empower the next wave of entrepreneurs, and remind us that sometimes, the most important innovations
              are the ones you never see.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '⚡', title: 'Developers are the customer', body: "Win engineers and the enterprise contracts follow. The sales motion is bottom-up — product first, procurement second." },
                { icon: '🔧', title: 'Infrastructure is leverage', body: 'Being embedded in other companies\' critical paths creates the deepest possible moat. Switching costs are existential.' },
                { icon: '🌐', title: 'Simplicity scales', body: "Seven lines of code. One price. No setup. The simpler your API, the more developers will build on it — and the more valuable you become." },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: 'rgba(99,91,255,0.2)', background: 'rgba(99,91,255,0.04)' }}>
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
                  Chapter 05: The On-Demand Model →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 05: The On-Demand Model</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Uber, DoorDash &amp; TaskRabbit — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
