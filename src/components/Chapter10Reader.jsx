import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, BarChart2, TrendingUp, Target } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#0052FF', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#0052FF' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#0052FF' }) {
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

// ─── Decentralization Spectrum ────────────────────────────────────────────────────
function DecentralizationSpectrum() {
  const [hovered, setHovered] = useState(null)
  const entries = [
    { pos: 5, label: 'Traditional Bank', color: '#888', detail: 'Central authority controls all transactions. You need permission. Your funds can be frozen.' },
    { pos: 20, label: 'PayPal / Venmo', color: '#888', detail: 'Slightly more accessible but still fully centralized. Accounts suspended without appeal.' },
    { pos: 38, label: 'Coinbase', color: '#0052FF', detail: 'Centralized business, decentralized rails. Regulated, compliant, US-accessible bridge to crypto.' },
    { pos: 55, label: 'OpenSea', color: '#7B3FE4', detail: 'Decentralized asset ownership (NFTs live on chain), but the marketplace interface is centralized.' },
    { pos: 72, label: 'Helium', color: '#34D058', detail: 'Community-owned infrastructure. Token holders vote on protocol. Hotspot owners earn directly.' },
    { pos: 92, label: 'Bitcoin / Ethereum', color: '#4ADE80', detail: 'No central authority. No permissions. No single point of failure. Anyone can validate transactions.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Decentralization Spectrum</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        "Decentralized" isn't binary. Every company in this chapter sits somewhere on the spectrum — and the position shapes everything from regulation risk to community trust.
      </p>
      <div className="relative mb-8">
        <div className="h-3 rounded-full mb-6" style={{ background: 'linear-gradient(to right, #888 0%, #0052FF 35%, #7B3FE4 55%, #34D058 72%, #CCFF00 100%)' }} />
        <div className="relative" style={{ height: '32px' }}>
          {entries.map((e, i) => (
            <button key={e.label} className="absolute -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${e.pos}%` }}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onClick={() => setHovered(hovered === i ? null : i)}>
              <div className="w-3 h-3 rounded-full border-2 border-base" style={{ background: e.color }} />
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="font-mono text-xs text-muted">Fully Centralized</span>
          <span className="font-mono text-xs text-muted">Fully Decentralized</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {entries.map((e, i) => (
          <button key={e.label} onClick={() => setHovered(hovered === i ? null : i)}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg border font-mono text-xs transition-all"
            style={{ borderColor: hovered === i ? e.color : 'var(--color-border)', background: hovered === i ? `${e.color}12` : 'var(--color-surface)', color: hovered === i ? e.color : 'rgb(var(--text-primary) / 0.6)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: e.color }} />
            {e.label}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {hovered !== null && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: `${entries[hovered].color}30` }}>
            <div className="font-mono text-xs font-bold mb-1" style={{ color: entries[hovered].color }}>{entries[hovered].label}</div>
            <p className="font-body text-sm text-muted leading-5">{entries[hovered].detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Coinbase Compliance Timeline ────────────────────────────────────────────────
function CoinbaseTimeline() {
  const events = [
    { y: '2012', title: 'Founded — Bitcoin wallet & exchange', detail: 'Armstrong and Ehrsam build a simple, consumer-friendly Bitcoin wallet. Security-first: majority of assets in offline cold storage.',  color: '#0052FF', icon: '🚀' },
    { y: '2014', title: 'The compliance pivot (controversial)', detail: 'Coinbase pursues full regulatory compliance — delisting coins, blocking transactions, KYC for all users. Crypto community calls it betrayal. Armstrong calls it "the bridge to mass adoption."', color: '#ef4444', icon: '⚖️' },
    { y: '2017', title: 'Bull run: 20M users added in weeks', detail: 'Bitcoin hits $19K. Coinbase becomes the most downloaded app in the US. Infrastructure struggles under load. The compliance bet proves its value — no regulatory shutdown.', color: '#0052FF', icon: '📈' },
    { y: '2018', title: 'Crypto winter — doubling down', detail: 'Bitcoin crashes 80%. Most competitors fold. Coinbase keeps building: institutional services, staking, USDC stablecoin. "We never stopped believing in the long-term vision."', color: '#888', icon: '❄️' },
    { y: '2021', title: 'Direct listing on NASDAQ ($COIN)', detail: 'First major crypto company to go public. $86B valuation on debut. The compliance pivot is now worth $86B in market cap.', color: '#4ADE80', icon: '🏆' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 relative pl-10">
      <div className="section-label">Coinbase: The Compliance Bet That Won</div>
      <div className="absolute left-3 top-6 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
      <div className="space-y-4">
        {events.map((e, i) => (
          <motion.div key={e.y} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
            <div className="absolute -left-8 w-3.5 h-3.5 rounded-full border-2 mt-3"
              style={{ background: e.color, borderColor: 'var(--color-base)' }} />
            <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span>{e.icon}</span>
                <span className="font-mono text-xs text-muted">{e.y}</span>
                <span className="font-mono text-xs font-bold" style={{ color: e.color }}>{e.title}</span>
              </div>
              <p className="font-body text-xs leading-5 text-muted">{e.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── OpenSea NFT Volume Chart ─────────────────────────────────────────────────────
function OpenSeaVolume() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { m: 'Jan 21', vol: 8, color: '#7B3FE4' },
    { m: 'Mar 21', vol: 45, color: '#7B3FE4' },
    { m: 'May 21', vol: 280, color: '#7B3FE4' },
    { m: 'Aug 21', vol: 3400, color: '#9B6FFF' },
    { m: 'Jan 22', vol: 4800, color: '#4ADE80' },
    { m: 'Mar 22', vol: 2600, color: '#7B3FE4' },
    { m: 'Jan 23', vol: 180, color: '#888' },
    { m: 'Jan 24', vol: 320, color: '#7B3FE4' },
  ]
  const max = 4800

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">OpenSea Monthly Volume (USD)</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">The NFT Boom — and What Came After</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        OpenSea went from $8M monthly volume to $4.8B in under a year. Then 96% of that volume evaporated. The decentralized model survived — the speculative bubble didn't.
      </p>
      <div className="flex items-end gap-1.5 mb-4" style={{ height: '120px' }}>
        {data.map((d, i) => (
          <div key={d.m} className="flex-1 flex flex-col items-center gap-1">
            <motion.div className="w-full rounded-t-sm" style={{ background: d.color, minHeight: '3px' }}
              initial={{ height: 0 }} animate={animated ? { height: `${Math.max((d.vol / max) * 112, 3)}px` } : { height: 0 }}
              transition={{ duration: 0.9, delay: i * 0.1 }} />
            <span className="font-mono text-muted leading-tight text-center" style={{ fontSize: '9px' }}>{d.m}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { val: '$4.8B', label: 'Peak monthly volume (Jan 2022)', color: '#4ADE80' },
          { val: '96%', label: 'Volume decline by 2023', color: '#ef4444' },
          { val: '$20B+', label: 'OpenSea peak valuation (2022)', color: '#7B3FE4' },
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

// ─── Helium Network Growth ────────────────────────────────────────────────────────
function HeliumNetworkGrowth() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { y: 'Jun 2019\nLaunch', helium: 100, compare: 'AT&T: 100K+ towers', pct: 1 },
    { y: 'Dec 2019', helium: 6000, compare: '', pct: 4 },
    { y: 'Jun 2020', helium: 15000, compare: '', pct: 10 },
    { y: 'Dec 2020', helium: 25000, compare: '', pct: 18 },
    { y: 'Jun 2021', helium: 86000, compare: 'AT&T: ~70K towers', pct: 52 },
    { y: 'Dec 2021', helium: 350000, compare: 'Surpassed AT&T+Verizon combined', pct: 100 },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Helium Network Hotspot Growth vs Telecoms</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">From 100 to 350,000 in 2.5 Years</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Helium deployed more wireless coverage nodes than AT&T and Verizon combined — without a single corporate tower, using only community-owned hardware and crypto incentives.
      </p>
      <div className="space-y-2 mb-6">
        {data.map((d, i) => (
          <div key={d.y}>
            <div className="flex justify-between mb-1 flex-wrap gap-1">
              <span className="font-mono text-xs text-muted whitespace-pre-line" style={{ fontSize: '10px' }}>{d.y}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold" style={{ color: '#34D058' }}>{d.helium.toLocaleString()} hotspots</span>
                {d.compare && <span className="font-mono text-xs text-muted italic" style={{ fontSize: '10px' }}>{d.compare}</span>}
              </div>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: '#34D058' }}
                initial={{ width: 0 }} animate={animated ? { width: `${d.pct}%` } : { width: 0 }}
                transition={{ duration: 0.9, delay: i * 0.12 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(52,208,88,0.06)', borderColor: 'rgba(52,208,88,0.25)', color: '#34D058' }}>
        AT&T spent $140B+ building its network over 50 years. Helium spent 0 — the community paid for the hardware and got rewarded with HNT tokens. That's the decentralized infrastructure playbook.
      </div>
    </motion.div>
  )
}

// ─── Web3 Revenue Models ──────────────────────────────────────────────────────────
function Web3RevenueModels() {
  const models = [
    {
      company: 'Coinbase', color: '#0052FF', emoji: '🏦', model: 'Centralized Exchange + Services',
      revenue: '$3B+ peak (2021)',
      streams: ['Trading fees (0.5–1.5% per transaction)', 'Staking & rewards (passthrough with margin)', 'Subscription & services (Coinbase One)', 'Institutional custody fees'],
      risk: 'Highly correlated with crypto market volume — revenue drops 70%+ in bear markets',
    },
    {
      company: 'OpenSea', color: '#7B3FE4', emoji: '🎨', model: 'NFT Marketplace Protocol',
      revenue: '$400M+ peak take (2022)',
      streams: ['2.5% transaction fee on all NFT sales', 'No listing fees (permissionless model)', 'Volume-dependent — fell 95%+ with NFT market'],
      risk: 'Zero diversification — 100% of revenue tied to NFT market sentiment',
    },
    {
      company: 'Helium', color: '#34D058', emoji: '📡', model: 'Token-Incentivized Infrastructure',
      revenue: 'Data credits + HNT token economics',
      streams: ['IoT device data credit purchases', 'HNT token inflation (incentivizes hotspot operators)', '5G roaming agreements (T-Mobile partnership)', 'Nova Labs pivot to telecom services'],
      risk: 'Token price volatility directly affects hotspot operator incentives — network can shrink fast',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Web3 Revenue Models Compared</div>
      <div className="space-y-4">
        {models.map((m, i) => (
          <motion.div key={m.company} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-5" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="text-2xl">{m.emoji}</span>
              <div>
                <div className="font-sans font-bold text-base text-primary">{m.company}</div>
                <div className="font-mono text-xs text-muted">{m.model} · {m.revenue}</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="font-mono text-xs font-bold mb-2" style={{ color: m.color }}>Revenue streams</div>
                <ul className="space-y-1">
                  {m.streams.map((s) => (
                    <li key={s} className="flex gap-1.5 items-start">
                      <div className="w-1 h-1 rounded-full flex-shrink-0 mt-1.5" style={{ background: m.color }} />
                      <span className="font-body text-xs leading-4 text-muted">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-xs font-bold mb-2" style={{ color: '#ef4444' }}>Key risk</div>
                <p className="font-body text-xs leading-5 text-muted">{m.risk}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 10: Platform Metrics Comparison ─────────────────────────────────────
function PlatformMetricsComparison() {
  const platforms = [
    {
      name: 'Discord', color: '#5865F2', emoji: '💬',
      dau: '19M', mau: '150M', ratio: '12.7%', retention: '35% D30', arpu: '$4.50/yr avg (Nitro)', session: '28 min/day',
      strategic: 'Server retention (community switching cost). If your community migrates to Discord, they build bonds that outlast the platform itself.',
    },
    {
      name: 'Twitch', color: '#9146FF', emoji: '🎮',
      dau: '31M', mau: '140M', ratio: '22.1%', retention: '52% D30', arpu: '$24/yr subscribed users', session: '95 min/day',
      strategic: 'Creator-audience relationship depth. A streamer with 500 loyal subscribers who tip $5/mo beats a channel with 50K passive viewers.',
    },
    {
      name: 'Roblox', color: '#E13E37', emoji: '🧱',
      dau: '88M', mau: '214M', ratio: '41.1%', retention: '64% D30', arpu: '$12.50/yr (Robux purchases)', session: '156 min/day',
      strategic: 'Time spent is the mission. 156 min/day average means Roblox is competing with sleep, not just other games. DAU/MAU ratio of 41% is among the highest in entertainment.',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border overflow-hidden" style={{ background: 'var(--color-surface-2)' }}>
      <div className="p-5 border-b border-border">
        <div className="section-label">Platform Metrics: Discord vs Twitch vs Roblox</div>
        <p className="font-body text-xs text-muted leading-5">Same category (gaming & entertainment). Wildly different metric profiles. Each teaches a different lesson about what engagement really means.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border" style={{ background: 'var(--color-surface-3)' }}>
              <th className="text-left p-3 font-mono text-xs text-muted">Metric</th>
              {platforms.map((p) => (
                <th key={p.name} className="text-center p-3 font-mono text-xs font-bold" style={{ color: p.color }}>
                  {p.emoji} {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { key: 'dau', label: 'Daily Active Users' },
              { key: 'mau', label: 'Monthly Active Users' },
              { key: 'ratio', label: 'DAU/MAU Ratio' },
              { key: 'retention', label: 'D30 Retention' },
              { key: 'session', label: 'Avg Session Length' },
              { key: 'arpu', label: 'ARPU (estimate)' },
            ].map((row, i) => (
              <tr key={row.key} className="border-b border-border" style={{ background: i % 2 === 0 ? 'var(--color-surface)' : 'transparent' }}>
                <td className="p-3 font-mono text-xs text-muted">{row.label}</td>
                {platforms.map((p) => (
                  <td key={p.name} className="p-3 font-mono text-xs text-center font-bold" style={{ color: p.color }}>
                    {p[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 space-y-3 border-t border-border">
        {platforms.map((p) => (
          <div key={p.name} className="rounded-lg p-3" style={{ background: `${p.color}08`, border: `1px solid ${p.color}20` }}>
            <span className="font-mono text-xs font-bold" style={{ color: p.color }}>{p.name} strategic insight: </span>
            <span className="font-body text-xs text-muted">{p.strategic}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 10: DAU/MAU Calculator ──────────────────────────────────────────────
function DAUMAUCalculator() {
  const [dau, setDau] = useState(1200)
  const [mau, setMau] = useState(10000)
  const ratio = ((dau / mau) * 100).toFixed(1)
  const ratioNum = parseFloat(ratio)

  const benchmarks = [
    { label: 'Social media (Facebook)', val: 65, color: '#1877F2' },
    { label: 'Gaming (Roblox)', val: 41, color: '#E13E37' },
    { label: 'Communication (Discord)', val: 13, color: '#5865F2' },
    { label: 'Your product', val: ratioNum, color: '#4ADE80' },
  ]

  const grade = ratioNum >= 50 ? { label: '🟢 Excellent', note: "World-class engagement. Users are coming back almost every day.", color: '#22c55e' }
    : ratioNum >= 25 ? { label: '🟡 Strong', note: 'Good daily habit. Focus on converting weekly users to daily.', color: '#eab308' }
    : ratioNum >= 10 ? { label: '🟠 Average', note: 'Users engage but aren\'t hooked yet. Improve onboarding and D7 activation.', color: '#f97316' }
    : { label: '🔴 Needs work', note: 'Most users are passive lurkers. Examine what brings people back and double down.', color: '#ef4444' }

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">DAU/MAU Ratio Calculator</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">How Sticky Is Your Product?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        DAU/MAU ratio is the single best proxy for habit formation. A high ratio means users come back daily — not just when they remember you exist.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {[
          { label: 'Daily Active Users (DAU)', val: dau, setVal: setDau, min: 100, max: 100000, step: 100, color: '#4ADE80' },
          { label: 'Monthly Active Users (MAU)', val: mau, setVal: setMau, min: 1000, max: 1000000, step: 1000, color: '#0052FF' },
        ].map((s) => (
          <div key={s.label}>
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-muted">{s.label}</span>
              <span className="font-mono text-sm font-bold" style={{ color: s.color }}>{s.val.toLocaleString()}</span>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.val}
              onChange={(e) => s.setVal(parseInt(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{ background: `linear-gradient(to right, ${s.color} 0%, ${s.color} ${((s.val - s.min) / (s.max - s.min)) * 100}%, var(--color-surface-3) ${((s.val - s.min) / (s.max - s.min)) * 100}%, var(--color-surface-3) 100%)` }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="text-center rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-1">Your DAU/MAU Ratio</div>
          <div className="font-sans font-black text-4xl" style={{ color: grade.color }}>{ratio}%</div>
          <div className="font-mono text-xs mt-1" style={{ color: grade.color }}>{grade.label}</div>
        </div>
        <div className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
          <div className="font-mono text-xs text-muted mb-2">What it means</div>
          <p className="font-body text-xs leading-5 text-muted">{grade.note}</p>
        </div>
      </div>

      <div className="section-label">Industry Benchmarks</div>
      <div className="space-y-2">
        {benchmarks.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs" style={{ color: b.color, fontWeight: b.label === 'Your product' ? 700 : 400 }}>{b.label}</span>
              <span className="font-mono text-xs font-bold" style={{ color: b.color }}>{b.val.toFixed(1)}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: b.color }}
                animate={{ width: `${Math.min(b.val, 100)}%` }} transition={{ duration: 0.6 }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 10: Retention Curve ────────────────────────────────────────────────
function RetentionCurve() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const curves = [
    {
      name: 'Roblox', color: '#E13E37',
      points: [100, 72, 64, 60, 58, 55, 53, 52, 51, 50],
    },
    {
      name: 'Twitch', color: '#9146FF',
      points: [100, 65, 55, 52, 50, 48, 46, 44, 43, 42],
    },
    {
      name: 'Discord', color: '#5865F2',
      points: [100, 50, 40, 37, 35, 33, 31, 30, 29, 28],
    },
    {
      name: 'Average App', color: '#888',
      points: [100, 32, 20, 14, 10, 8, 7, 6, 5, 5],
    },
  ]
  const days = ['D1', 'D3', 'D7', 'D14', 'D21', 'D30', 'D45', 'D60', 'D75', 'D90']
  const H = 100

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Retention Curves — Gaming vs Average App</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Why D30 Is the Retention Signal That Matters</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Every app loses users after install. The question is where the curve flattens. Apps that flatten above 30% at D30 have found a habit-forming core. Below 10% means most users never found the value.
      </p>
      <div className="relative mb-4" style={{ height: `${H + 20}px` }}>
        <svg className="absolute inset-0 w-full" style={{ height: `${H + 20}px` }} viewBox={`0 0 ${days.length * 60} ${H + 20}`} preserveAspectRatio="none">
          {curves.map((c) => {
            const pts = c.points.map((v, i) => `${i * 60 + 30},${H - (v / 100) * H + 10}`).join(' ')
            return (
              <motion.polyline key={c.name} points={pts} fill="none" stroke={c.color} strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }} animate={animated ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: 'easeOut' }} />
            )
          })}
          {/* y-axis labels */}
          {[0, 25, 50, 75, 100].map((v) => (
            <text key={v} x="0" y={H - (v / 100) * H + 14} fontSize="8" fill="rgba(150,150,150,0.6)">{v}%</text>
          ))}
        </svg>
      </div>
      <div className="flex gap-3 flex-wrap mb-4">
        {curves.map((c) => (
          <div key={c.name} className="flex items-center gap-1.5">
            <div className="w-4 h-0.5" style={{ background: c.color }} />
            <span className="font-mono text-xs" style={{ color: c.color }}>{c.name}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        {['D1', 'D7', 'D30', 'D90'].map((d) => (
          <span key={d} className="font-mono text-xs text-muted">{d}</span>
        ))}
      </div>
      <div className="mt-4 rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(204,255,0,0.06)', borderColor: 'rgba(204,255,0,0.25)', color: '#4ADE80' }}>
        Rule of thumb: If D30 retention is below 10%, fix it before spending on user acquisition. You're filling a leaky bucket.
      </div>
    </motion.div>
  )
}

// ─── Teaching 10: Metrics Hierarchy ──────────────────────────────────────────────
function MetricsHierarchy() {
  const [active, setActive] = useState(0)
  const tiers = [
    {
      tier: 'North Star Metric', color: '#4ADE80', icon: '⭐', examples: ['Roblox: DAU × session length (engagement hours)', 'Twitch: Concurrent viewers × creator count', 'Discord: Messages sent in active servers'],
      why: "One metric that captures whether your core value proposition is being delivered. Align every team decision around it. If your North Star is healthy, revenue follows.",
    },
    {
      tier: 'Engagement Metrics', color: '#00ED64', icon: '🔥', examples: ['DAU/MAU ratio', 'Session length & frequency', 'Feature adoption rate', 'Content creation rate (for UGC platforms)'],
      why: "These tell you if users are getting value. High engagement precedes revenue. Low engagement signals that the product isn't habit-forming.",
    },
    {
      tier: 'Retention Metrics', color: '#0052FF', icon: '🔁', examples: ['D1/D7/D30 retention', 'Churn rate (monthly & annual)', 'Resurrection rate (churned users returning)', 'Cohort retention curves'],
      why: "Retention is the health metric. If you can't retain users, no acquisition strategy will work long-term. Fix retention before scaling growth.",
    },
    {
      tier: 'Revenue Metrics', color: '#FC6D26', icon: '💰', examples: ['ARPU (Average Revenue Per User)', 'LTV (Lifetime Value)', 'Conversion rate (free → paid)', 'MRR / ARR'],
      why: "Revenue metrics confirm that your engagement is monetizable. High engagement + low ARPU = you haven't found where value can be captured. High ARPU + low retention = you're selling once but not building a business.",
    },
    {
      tier: 'Vanity Metrics (avoid)', color: '#888', icon: '🚫', examples: ['Total registered users (includes churned)', 'Twitter followers / social media reach', 'Pageviews without session context', 'App store downloads without activation'],
      why: "These look good in press releases but don't correlate with business health. Every successful metric in the tiers above tells you something actionable. Vanity metrics just feel good.",
    },
  ]
  const t = tiers[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Metrics Hierarchy</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">What to Measure and Why</h3>
      <div className="flex gap-1 flex-wrap mb-5">
        {tiers.map((tr, i) => (
          <button key={tr.tier} onClick={() => setActive(i)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold transition-all duration-200"
            style={{
              background: active === i ? tr.color : 'var(--color-surface)',
              borderColor: active === i ? tr.color : 'var(--color-border)',
              color: active === i ? (tr.color === '#CCFF00' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>
            <span>{tr.icon}</span> {tr.tier.split(' ')[0]}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${t.color}30` }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{t.icon}</span>
            <div className="font-sans font-bold text-base text-primary">{t.tier}</div>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{t.why}</p>
          <div className="font-mono text-xs font-bold mb-2" style={{ color: t.color }}>Examples:</div>
          <div className="flex flex-wrap gap-2">
            {t.examples.map((e) => (
              <span key={e} className="font-mono text-xs px-2 py-1 rounded" style={{ background: `${t.color}10`, color: t.color, border: `1px solid ${t.color}20` }}>{e}</span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 10: Full Section ─────────────────────────────────────────────────────
function TeachingSection10() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'northstar', label: 'Have you defined one North Star Metric that captures whether your core value proposition is being delivered?' },
    { id: 'retention', label: 'Do you track D1, D7, and D30 retention cohorts — and does your team review them weekly?' },
    { id: 'daumau', label: 'Is your DAU/MAU ratio above 15%? If not, do you understand why users aren\'t returning daily?' },
    { id: 'vanity', label: 'Have you audited your dashboard to remove vanity metrics that don\'t drive decisions?' },
    { id: 'abtesting', label: 'Do you run A/B tests before shipping major product changes, measuring impact on your North Star?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(88,101,242,0.06) 0%, rgba(145,70,255,0.04) 100%)', border: '1px solid rgba(88,101,242,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#5865F2', boxShadow: '0 0 16px rgba(88,101,242,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#5865F2' }}>Teaching 10</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Data & Metrics</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          In gaming and entertainment, data isn't just a reporting tool — it's the heartbeat of product development.
          Platforms like Discord, Twitch, and Roblox thrive because they obsessively track, analyze, and act on
          <strong className="text-primary"> the right metrics.</strong> Understanding what to measure is what separates breakout hits from forgettable launches.
        </p>
      </div>

      <MetricsHierarchy />
      <DAUMAUCalculator />
      <RetentionCurve />
      <PlatformMetricsComparison />

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Lessons from the Field</div>
        <div className="space-y-4">
          {[
            { icon: <Target size={16} style={{ color: '#5865F2' }} />, color: '#5865F2', title: 'Track What Matters', body: "Not every metric is equally important. Discord tracks 'messages sent in active servers' — not just total message count. Roblox tracks hours of engagement, not just logins. The specificity of the metric reveals the specificity of the business model." },
            { icon: <BarChart2 size={16} style={{ color: '#9146FF' }} />, color: '#9146FF', title: 'Iterate with Data', body: "Use A/B testing, cohort analysis, and funnel tracking to experiment. Twitch discovered that 'bits' (micro-tipping) converted at 3× the rate of monthly subscriptions for casual viewers — only through multivariate testing of the monetization UI." },
            { icon: <TrendingUp size={16} style={{ color: '#E13E37' }} />, color: '#E13E37', title: 'Predict Before It Happens', body: "Roblox uses predictive LTV models to identify high-value users within their first 3 sessions — before those users have spent a dollar. This allows the recommendation engine to personalize the experience before the user knows they're a power user." },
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
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Metrics Maturity Audit</h3>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(88,101,242,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(88,101,242,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#5865F2' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">📊</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your metrics practice is data-driven.</div>
              <div className="font-mono text-xs text-muted">Now build your weekly metrics review ritual and share it with the whole team — not just leadership.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} gap{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining — teams that can't measure can't improve. Fill these gaps before adding engineers.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(88,101,242,0.06), rgba(88,101,242,0.02))', border: '1px solid rgba(88,101,242,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Data and metrics are foundational to building, scaling, and optimizing gaming and entertainment platforms.",
            "Focus on engagement, retention, and monetization metrics — in that order. Engagement precedes retention. Retention precedes revenue.",
            "The best teams use data not just to measure, but to learn, iterate, and delight their communities.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#5865F2' }}>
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

// ─── Main Chapter 10 Reader ───────────────────────────────────────────────────────
export default function Chapter10Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#0052FF' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch10-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#0052FF' }}>Chapter 10</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Decentralization</span>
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
            <div className="section-label">Decentralization</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Startups<br />Without a Center
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Coinbase, OpenSea, and Helium didn't just build products — they built protocols,
              platforms, and communities where users are owners and innovation is global.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={86} suffix="B" prefix="$" label="Coinbase IPO valuation" color="#0052FF" />
              <AnimatedStat end={4.8} suffix="B peak vol" prefix="$" label="OpenSea (Jan 2022)" color="#7B3FE4" decimals={1} />
              <AnimatedStat end={350} suffix="K+" label="Helium hotspots (peak)" color="#34D058" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── SPECTRUM ──────────────────────────────── */}
          <DecentralizationSpectrum />

          <div className="border-t border-border my-16" />

          {/* ── COINBASE ──────────────────────────────── */}
          <CompanyHeader emoji="🏦" name="Coinbase" year="San Francisco · 2012"
            tagline="The controversial compliance bet that made crypto accessible to 100M+ people." color="#0052FF" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2012, Brian Armstrong was a software engineer at Airbnb, fascinated by Bitcoin's promise but frustrated
            by how hard it was to actually buy and store cryptocurrency. He imagined a world where anyone could safely
            and easily access digital money — open, borderless, decentralized.
          </p>

          <PullQuote quote="I wanted to build the bridge between the old financial system and the new. But first, we had to make crypto as simple as buying a book on Amazon."
            author="Brian Armstrong, Coinbase CEO" color="#0052FF" />

          <CoinbaseTimeline />

          <TranslatorNote color="#0052FF"
            note="Coinbase's compliance decision in 2014 was one of the most contrarian bets in tech history — and one of the most correct. The crypto community saw compliance as betrayal. Armstrong saw it as the only path to mass adoption. At Microsoft, I saw this same tension play out when we moved Office to the cloud: enterprise customers screamed about data sovereignty while consumers wanted simpler pricing. The teams that held firm on the 'right answer for mass adoption' — even under community pressure — consistently won. Armstrong's compliance pivot followed the same logic: serve the customer who doesn't exist yet, not just the one complaining today." />

          <div className="border-t border-border my-16" />

          {/* ── OPENSEA ───────────────────────────────── */}
          <CompanyHeader emoji="🎨" name="OpenSea" year="New York · 2017"
            tagline="Built the permissionless marketplace for digital ownership. Then survived its own bubble." color="#7B3FE4" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2017, Alex Atallah and Devin Finzer saw a strange new trend: people buying digital cats —
            CryptoKitties — on Ethereum. While most dismissed it as a fad, they saw a bigger opportunity:
            a decentralized marketplace for any digital asset.
          </p>

          <PullQuote quote="We wanted to be the eBay for NFTs. But with no central authority, and no gatekeepers."
            author="Devin Finzer, OpenSea CEO" color="#7B3FE4" />

          <OpenSeaVolume />

          <TranslatorNote color="#7B3FE4"
            note="OpenSea's story is a perfect illustration of the 'platform vs speculation' problem. The platform was genuinely valuable — a permissionless marketplace for digital ownership is a legitimate innovation. But $4.8B in monthly volume wasn't driven by demand for digital ownership. It was driven by speculation. The 96% decline didn't mean the technology failed — it meant the speculative overlay collapsed. The underlying use case (provably scarce digital assets) is real. The question for OpenSea and all Web3 marketplaces is: what's the 5% of NFT use cases that aren't speculative? Gaming items, event tickets, domain names, creator monetization. That's where the durable business is." />

          <div className="border-t border-border my-16" />

          {/* ── HELIUM ────────────────────────────────── */}
          <CompanyHeader emoji="📡" name="Helium" year="San Francisco · 2019"
            tagline="Crowdsourced a wireless network with crypto rewards. Beat AT&T in 2.5 years." color="#34D058" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Amir Haleem had a wild idea: what if you could crowdsource a wireless network, rewarding people for
            running hotspots in their homes? In 2019, Helium launched with a decentralized model — users bought
            and installed miners that provided long-range wireless coverage for IoT devices, earning crypto tokens.
          </p>

          <PullQuote quote="We wanted to build a network owned by the people, not the telecom giants."
            author="Amir Haleem, Helium CEO" color="#34D058" />

          <HeliumNetworkGrowth />

          <TranslatorNote color="#34D058"
            note="Helium's proof-of-coverage innovation solved a problem that's plagued distributed systems forever: how do you verify that a node is actually doing what it claims? Without verification, you get free-riders — people collecting rewards without providing coverage. Helium's blockchain-based verification created real economic incentives tied to real-world utility. It's the same mechanism that makes Bitcoin mining trustworthy: it's expensive to cheat. The lesson for decentralized infrastructure founders: the incentive design IS the product. Get the tokenomics wrong and the network collapses. Get it right and you have a self-expanding infrastructure army." />

          <div className="border-t border-border my-16" />

          {/* ── WEB3 REVENUE MODELS ───────────────────── */}
          <Web3RevenueModels />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🏦', company: 'Coinbase', color: '#0052FF', pivot: 'Nearly launched Bitcoin-only',
                  detail: 'Coinbase nearly launched as a Bitcoin-only wallet — the original product was entirely BTC-focused. The decision to support Ethereum and then every major asset class was contentious internally. Each addition required new compliance analysis per coin.' },
                { emoji: '🎨', company: 'OpenSea', color: '#7B3FE4', pivot: 'Tried curated-only briefly',
                  detail: 'OpenSea experimented with a curated-only marketplace model to combat scams and low-quality listings. User backlash was immediate and severe — openness was central to the brand identity. They reopened to all within weeks.' },
                { emoji: '📡', company: 'Helium', color: '#34D058', pivot: 'Considered traditional telecom partnership',
                  detail: 'Early Helium discussions included partnering with established carriers rather than building the community model from scratch. The telecom partnership path was rejected as "doing the same thing with better marketing." The bet on community ownership was the company.' },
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

          {/* ── TEACHING 10 ───────────────────────────── */}
          <TeachingSection10 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(0,82,255,0.05)', border: '1px solid rgba(0,82,255,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="Decentralization is messy. But it's also unstoppable."
              author="Brian Armstrong, Coinbase" color="#0052FF" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Decentralized startups don't just build products — they build protocols, platforms, and communities
              that can outlive any single company. Their power comes from distributing control, incentives,
              and innovation across the world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🌐', color: '#0052FF', title: 'Users are owners', body: "Helium's network is owned by its hotspot operators. Coinbase's users own their keys. OpenSea's sellers own their contracts. When users own the network, they grow it themselves." },
                { icon: '⚖️', color: '#7B3FE4', title: 'Compliance is a moat', body: "Coinbase's compliance bet seemed like capitulation. It turned out to be the highest-value strategic decision in crypto. The regulated path is the path to institutional money, mass adoption, and IPO." },
                { icon: '🌱', color: '#34D058', title: 'Incentives design the network', body: "Helium's proof-of-coverage didn't just reward operators — it designed the shape of the network's growth. The incentive structure IS the product roadmap." },
              ].map((t) => (
                <div key={t.title} className="rounded-xl p-4 border" style={{ borderColor: `${t.color}20`, background: `${t.color}04` }}>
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
                  Chapter 11: Pivots & Iteration →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 11: Pivots & Iteration</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Salesforce, HubSpot &amp; Atlassian — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
