import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, AlertTriangle, TrendingDown, Trophy } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#CCFF00', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#ef4444' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#ef4444' }) {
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

// ─── Failure Autopsy Card ─────────────────────────────────────────────────────────
function FailureAutopsy({ name, emoji, color, peaked, died, raised, peakVal, killers, lesson, pivotThatCouldHaveSaved }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="rounded-2xl border overflow-hidden mb-6"
      style={{ borderColor: `${color}40`, background: 'var(--color-surface)' }}>
      {/* header */}
      <div className="p-5" style={{ background: `${color}08` }}>
        <div className="flex items-start gap-4 flex-wrap">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: `${color}15`, border: `1px solid ${color}30` }}>{emoji}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-sans font-black text-xl text-primary">{name}</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ background: `${color}20`, color }}>💀 Defunct</span>
            </div>
            <div className="flex gap-4 flex-wrap">
              <span className="font-mono text-xs text-muted">Peak: {peaked}</span>
              <span className="font-mono text-xs text-muted">Died: {died}</span>
              <span className="font-mono text-xs text-muted">Raised: {raised}</span>
              <span className="font-mono text-xs font-bold" style={{ color }}>Peak val: {peakVal}</span>
            </div>
          </div>
          <button onClick={() => setOpen(!open)}
            className="font-mono text-xs px-3 py-1.5 rounded-lg border transition-all"
            style={{ borderColor: `${color}40`, color, background: open ? `${color}15` : 'transparent' }}>
            {open ? 'Less' : 'Autopsy ↓'}
          </button>
        </div>
      </div>
      {/* killers always visible */}
      <div className="p-5 border-t" style={{ borderColor: `${color}20` }}>
        <div className="section-label" style={{ color }}>Cause of Death</div>
        <div className="space-y-2">
          {killers.map((k, i) => (
            <div key={i} className="flex gap-3 items-start">
              <TrendingDown size={14} className="flex-shrink-0 mt-0.5" style={{ color }} />
              <div>
                <span className="font-sans font-bold text-sm text-primary">{k.title}: </span>
                <span className="font-body text-sm text-muted">{k.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* expandable autopsy */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t" style={{ borderColor: `${color}20` }}>
            <div className="p-5 space-y-4">
              <div>
                <div className="font-mono text-xs font-bold mb-2" style={{ color: '#4ADE80' }}>The Pivot That Could Have Saved Them</div>
                <p className="font-body text-sm leading-6 text-muted">{pivotThatCouldHaveSaved}</p>
              </div>
              <div className="rounded-xl px-4 py-3 border" style={{ background: 'rgba(204,255,0,0.06)', borderColor: 'rgba(204,255,0,0.25)' }}>
                <div className="font-mono text-xs font-bold mb-1" style={{ color: '#4ADE80' }}>Lesson</div>
                <p className="font-body text-sm leading-5 text-muted">{lesson}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── MoviePass Unit Economics Visualizer ─────────────────────────────────────────
function MoviePassDeathSpiral() {
  const [visits, setVisits] = useState(4)
  const ticketPrice = 15
  const sub = 10
  const revenue = sub
  const cost = visits * ticketPrice
  const unitEcon = revenue - cost
  const isGood = unitEcon >= 0
  const months = isGood
    ? '∞ — model works'
    : `~${Math.ceil(100 / Math.abs(unitEcon))} months to insolvency`

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">MoviePass Unit Economics — The Death Spiral Calculator</div>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        MoviePass charged $10/month and paid full price for every ticket. Drag the slider to see how quickly the model collapsed with typical usage.
      </p>
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs text-muted">Monthly movie visits per subscriber</span>
          <span className="font-mono text-sm font-bold" style={{ color: isGood ? '#22c55e' : '#ef4444' }}>{visits} visits/mo</span>
        </div>
        <input type="range" min={1} max={10} step={1} value={visits} onChange={(e) => setVisits(parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer mb-2"
          style={{ background: `linear-gradient(to right, ${isGood ? '#22c55e' : '#ef4444'} 0%, ${isGood ? '#22c55e' : '#ef4444'} ${(visits - 1) / 9 * 100}%, var(--color-surface-3) ${(visits - 1) / 9 * 100}%, var(--color-surface-3) 100%)` }}
        />
        <div className="flex justify-between font-mono text-xs text-muted">
          <span>1 (rarely goes)</span>
          <span>5 (avg MoviePass user)</span>
          <span>10 (film buff)</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Revenue per user', val: `$${revenue}`, color: '#22c55e' },
          { label: 'Cost per user', val: `$${cost}`, color: '#ef4444' },
          { label: 'Unit economics', val: `${unitEcon >= 0 ? '+' : ''}$${unitEcon}`, color: isGood ? '#22c55e' : '#ef4444' },
        ].map((s) => (
          <div key={s.label} className="text-center rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="font-sans font-black text-2xl mb-1" style={{ color: s.color }}>{s.val}</div>
            <div className="font-mono text-xs text-muted leading-3">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: isGood ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)' }}>
        <p className="font-mono text-xs" style={{ color: isGood ? '#22c55e' : '#ef4444' }}>
          {isGood
            ? '✓ At this usage rate, the model works. MoviePass needed users to go ≤0.6 times per month to break even.'
            : `✗ At ${visits} visits/month, MoviePass loses $${Math.abs(unitEcon)} per user per month. With 3M subscribers: -$${(Math.abs(unitEcon) * 3000000 / 1000000).toFixed(0)}M/month. Runway: ${months}.`
          }
        </p>
      </div>

      <div className="mt-4 rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(239,68,68,0.06)', borderColor: 'rgba(239,68,68,0.25)', color: '#ef4444' }}>
        MoviePass's actual average subscriber used the service 3.1× per month. At $15 avg ticket price: -$36.50/user/month. 3M subscribers × -$36.50 = -$109.5M/month. That's the death spiral.
      </div>
    </motion.div>
  )
}

// ─── Failure Pattern Matrix ───────────────────────────────────────────────────────
function FailurePatternMatrix() {
  const patterns = [
    { pattern: 'Premature Scaling', color: '#ef4444', companies: ['Fab.com', 'Boo.com', 'Quibi', 'WeWork'], warning: 'Burning runway on operations before nailing unit economics or product-market fit. Hiring for world domination before you\'ve proven your beachhead.' },
    { pattern: 'Broken Unit Economics', color: '#F97316', companies: ['MoviePass', 'Homejoy', 'Sprig', 'Munchery'], warning: 'Negative gross margin at scale. Every new customer makes the problem worse. Subsidizing growth with investor capital, hoping future scale fixes the math — it rarely does.' },
    { pattern: 'Tech Without Market Fit', color: '#D97706', companies: ['Jawbone', 'Google Glass', 'Amazon Fire Phone'], warning: 'Building beautiful technology for problems customers don\'t have — or aren\'t willing to pay to solve. Falling in love with the product, not the customer.' },
    { pattern: 'Timing Mismatch', color: '#888', companies: ['Webvan', 'Pets.com', 'Kozmo'], warning: 'Vision that was right — but 10–15 years too early. Infrastructure didn\'t exist (smartphones, broadband, logistics density). The market wasn\'t ready. Their successors (Instacart, Chewy, DoorDash) capitalized on the same idea when the timing was right.' },
  ]
  const [active, setActive] = useState(0)
  const p = patterns[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Four Fatal Failure Patterns</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Most startup failures aren't random acts of bad luck. They fall into patterns. Learn to recognize them early enough to change course.
      </p>
      <div className="flex gap-1 flex-wrap mb-5">
        {patterns.map((pat, i) => (
          <button key={pat.pattern} onClick={() => setActive(i)}
            className="px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold transition-all"
            style={{ background: active === i ? pat.color : 'var(--color-surface)', borderColor: active === i ? pat.color : 'var(--color-border)', color: active === i ? '#fff' : 'rgb(var(--text-primary) / 0.6)' }}>
            {pat.pattern.split(' ')[0]}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${p.color}30` }}>
          <div className="font-sans font-bold text-base text-primary mb-2">{p.pattern}</div>
          <div className="flex flex-wrap gap-2 mb-3">
            {p.companies.map((c) => (
              <span key={c} className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}20` }}>💀 {c}</span>
            ))}
          </div>
          <div className="flex items-start gap-2">
            <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" style={{ color: p.color }} />
            <p className="font-body text-sm leading-6 text-muted">{p.warning}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Warning Signals Checker ──────────────────────────────────────────────────────
function WarningSignalsChecker() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))
  const signals = [
    { id: 's1', danger: 'red', text: 'Your best customers are churning faster than new ones arrive.' },
    { id: 's2', danger: 'red', text: 'Your gross margin shrinks (or stays negative) as you grow.' },
    { id: 's3', danger: 'red', text: 'You\'re spending more on acquiring a user than you\'ll ever make back from them.' },
    { id: 's4', danger: 'orange', text: 'Your growth is driven entirely by free or heavily-discounted users.' },
    { id: 's5', danger: 'orange', text: 'You\'ve launched in 3+ new markets without a clear winner.' },
    { id: 's6', danger: 'orange', text: 'You\'re adding features because competitors have them, not because customers ask.' },
    { id: 's7', danger: 'yellow', text: 'You haven\'t talked to a paying customer in more than 2 weeks.' },
    { id: 's8', danger: 'yellow', text: 'Your cash runway is under 9 months with no clear path to profitability or next raise.' },
  ]
  const redHits = signals.filter((s) => checked[s.id] && s.danger === 'red').length
  const orangeHits = signals.filter((s) => checked[s.id] && s.danger === 'orange').length
  const yellowHits = signals.filter((s) => checked[s.id] && s.danger === 'yellow').length
  const total = redHits + orangeHits + yellowHits

  const verdict = redHits >= 2 ? { label: '🆘 Immediate Action Required', note: 'Two or more red signals mean your business has structural problems that growth will not solve. Stop expanding. Cut burn. Do deep customer discovery this week.', color: '#ef4444' }
    : redHits === 1 || orangeHits >= 2 ? { label: '⚠️ Serious Warning', note: 'You have compounding signals. Address the red signal before it becomes existential. Pause non-critical growth initiatives and fix the foundation.', color: '#F97316' }
    : total >= 2 ? { label: '🟡 Monitor Closely', note: 'Yellow signals become orange signals if ignored. Review these monthly with your leadership team and set tripwires — specific metrics that, if crossed, trigger immediate review.', color: '#eab308' }
    : total === 0 ? null
    : { label: '✅ Healthy Signals', note: 'One signal isn\'t a crisis — it\'s a data point. Investigate the root cause and track it weekly to ensure it\'s not a leading indicator of bigger problems.', color: '#22c55e' }

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Warning Signal Diagnostic</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Check Honestly — Before the Market Does</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        These are the signals that founders of Fab, MoviePass, Jawbone, and Webvan ignored. Check any that apply to your business.
      </p>
      <div className="space-y-2 mb-6">
        {signals.map((s) => {
          const dangerColor = s.danger === 'red' ? '#ef4444' : s.danger === 'orange' ? '#F97316' : '#eab308'
          return (
            <motion.button key={s.id} onClick={() => toggle(s.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left border transition-all duration-200"
              style={{ background: checked[s.id] ? `${dangerColor}08` : 'var(--color-surface)', borderColor: checked[s.id] ? `${dangerColor}40` : 'var(--color-border)' }}>
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: dangerColor }} />
              <AnimatePresence mode="wait">
                {checked[s.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={16} style={{ color: dangerColor }} className="flex-shrink-0" /></motion.div>
                  : <motion.div key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Circle size={16} className="text-muted flex-shrink-0" /></motion.div>
                }
              </AnimatePresence>
              <span className="font-body text-sm leading-5" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{s.text}</span>
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
        {verdict && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-xl border p-4" style={{ borderColor: `${verdict.color}40`, background: `${verdict.color}08` }}>
            <div className="font-sans font-bold text-base mb-2" style={{ color: verdict.color }}>{verdict.label}</div>
            <p className="font-body text-sm leading-6 text-muted">{verdict.note}</p>
          </motion.div>
        )}
        {total === 0 && Object.keys(checked).length === 0 && (
          <div className="text-center font-mono text-xs text-muted">Check any signals that apply ↑</div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 12: Exit Types ──────────────────────────────────────────────────────
function ExitTypesComparison() {
  const [active, setActive] = useState(0)
  const exits = [
    {
      type: 'Acquisition (M&A)', color: '#4ADE80', emoji: '🤝', rarity: 'Most common (~90% of exits)',
      how: 'A strategic buyer acquires your company — either for the product (strategic fit), the users (market share), or the team (acquihire).',
      pros: ['Fast liquidity for founders and investors', 'Resources and distribution from the buyer', 'Lower regulatory burden than IPO', 'Protection from competition: acquired by the competitor'],
      cons: ['Loss of control — buyer sets direction post-acquisition', 'Earn-out clauses delay full payout (often 2–3 years)', 'Culture clash can destroy the team you built', 'Often priced lower than an IPO peak'],
      examples: [
        { co: 'Instagram', buyer: 'Facebook', price: '$1B', year: '2012', note: '13 employees. 30M users. 18 months old. Most photographed acquisition in history.' },
        { co: 'WhatsApp', buyer: 'Facebook', price: '$19B', year: '2014', note: '55 employees. 450M users. Still the largest tech acquisition before Microsoft/Activision.' },
        { co: 'GitHub', buyer: 'Microsoft', price: '$7.5B', year: '2018', note: '28M developers. Microsoft promised no interference. Largely delivered.' },
      ],
    },
    {
      type: 'IPO (Public Offering)', color: '#10A37F', emoji: '🏛️', rarity: 'Rare (~1% of venture-backed startups)',
      how: 'Your company sells shares on a public exchange (NYSE, NASDAQ). Existing shareholders get liquidity. The company raises fresh capital.',
      pros: ['Largest potential valuation (market sets price)', 'Massive brand awareness on day of listing', 'Currency for acquisitions (public stock)', 'Founder can retain control with dual-class structure'],
      cons: ['Enormous time cost: 12–18 month process', 'Full public disclosure of all financials', 'Quarterly earnings pressure changes priorities', 'Lock-up period: insiders can\'t sell for 180 days'],
      examples: [
        { co: 'Salesforce', buyer: 'NASDAQ', price: '$110M raised', year: '2004', note: 'First major SaaS IPO. Pioneered the cloud software category. Marc Benioff rang the bell in a monk\'s robe.' },
        { co: 'Atlassian', buyer: 'NASDAQ', price: '$5.8B valuation', year: '2015', note: 'Raised zero traditional VC. Profitable at IPO. Proved PLG (product-led growth) at scale.' },
        { co: 'GitLab', buyer: 'NASDAQ', price: '$14.4B valuation', year: '2021', note: 'Fully remote. No corporate offices. Open source foundation. Profitable path at IPO.' },
      ],
    },
    {
      type: 'Management Buyout', color: '#D97706', emoji: '👥', rarity: 'Uncommon in VC-backed tech',
      how: 'The management team (often with PE backing) buys out existing shareholders. Common when a founder wants to exit but the team wants to continue.',
      pros: ['Preserves culture and leadership continuity', 'Team becomes owners — strong alignment', 'Avoids integration risk of outside buyer', 'Flexible timeline'],
      cons: ['Requires PE or debt financing — leverage risk', 'Smaller exit price than strategic sale', 'Not viable if company isn\'t profitable or near-profitable', 'Investor misalignment if VCs want higher returns'],
      examples: [
        { co: 'Dell', buyer: 'Michael Dell + Silver Lake', price: '$24.9B', year: '2013', note: 'Largest MBO in history. Went public again in 2018 after restructuring. Rare example at this scale.' },
      ],
    },
    {
      type: 'Acquihire', color: '#7C3AED', emoji: '🧠', rarity: 'Common for failed startups',
      how: 'The acquiring company primarily wants the team — not the product or revenue. Often happens after a startup has failed to achieve product-market fit but has a strong technical team.',
      pros: ['Provides outcome for team even when product failed', 'Founder gets credit (and sometimes cash)', 'Fast process: often 30–60 days', 'Preserves team relationships'],
      cons: ['Low price — typically $1–5M per key hire', 'Product is usually shut down', 'Investors often get little to nothing', 'Founder reputation: "acquihired" carries a stigma'],
      examples: [
        { co: 'Siri', buyer: 'Apple', price: 'Undisclosed (~$200M)', year: '2010', note: 'Apple bought Siri\'s team 2 months after the app launched. Products rarely survive acquihire intact.' },
        { co: 'DeepMind', buyer: 'Google', price: '~$500M', year: '2014', note: 'Actually a talent + research acquihire. The team is intact and still operates semi-independently.' },
      ],
    },
    {
      type: 'Stay Private', color: '#0052FF', emoji: '🔐', rarity: 'Increasingly common (bootstrapped + profitable)',
      how: 'Deliberate choice not to exit. Common for profitable, bootstrapped companies that generate cash without needing public markets or strategic buyers.',
      pros: ['Complete control — no board, no public pressure', 'No dilution, no lock-up periods', 'Long-term thinking without quarterly pressure', 'Optionality preserved — can exit when it makes sense'],
      cons: ['No liquidity for early shareholders', 'Limited capital for large acquisitions', 'Harder to compete for talent against stock-rich public companies', 'Succession risk if founder wants to move on'],
      examples: [
        { co: 'Basecamp (37signals)', buyer: '— self-funded', price: 'Profitable, private', year: 'Forever', note: 'Explicitly chose not to raise VC. David Heinemeier Hansson wrote "It Doesn\'t Have to Be Crazy at Work" as a manifesto for sustainable growth.' },
        { co: 'Mailchimp', buyer: 'Intuit ($12B)', price: '$12B', year: '2021', note: 'Bootstrapped for 20 years. Then sold for $12B. Proof that staying private for a long time doesn\'t preclude a massive exit.' },
      ],
    },
  ]
  const e = exits[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The 5 Exit Strategies — Compared</div>
      <div className="flex gap-1 flex-wrap mb-5">
        {exits.map((ex, i) => (
          <button key={ex.type} onClick={() => setActive(i)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold transition-all duration-200"
            style={{ background: active === i ? ex.color : 'var(--color-surface)', borderColor: active === i ? ex.color : 'var(--color-border)', color: active === i ? (ex.color === '#CCFF00' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)' }}>
            <span>{ex.emoji}</span> <span className="hidden sm:block">{ex.type.split(' ')[0]}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div className="rounded-xl border p-5 mb-4" style={{ background: 'var(--color-surface)', borderColor: `${e.color}30` }}>
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="text-2xl">{e.emoji}</span>
              <div>
                <div className="font-sans font-bold text-base text-primary">{e.type}</div>
                <div className="font-mono text-xs" style={{ color: e.color }}>{e.rarity}</div>
              </div>
            </div>
            <p className="font-body text-sm leading-6 text-muted mb-4">{e.how}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div>
                <div className="font-mono text-xs font-bold mb-2" style={{ color: '#22c55e' }}>Pros</div>
                <ul className="space-y-1">
                  {e.pros.map((p) => (
                    <li key={p} className="flex gap-1.5"><span className="text-green-400 flex-shrink-0 text-xs">+</span><span className="font-body text-xs leading-4 text-muted">{p}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-xs font-bold mb-2" style={{ color: '#ef4444' }}>Cons</div>
                <ul className="space-y-1">
                  {e.cons.map((c) => (
                    <li key={c} className="flex gap-1.5"><span style={{ color: '#ef4444' }} className="flex-shrink-0 text-xs">−</span><span className="font-body text-xs leading-4 text-muted">{c}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div>
            <div className="font-mono text-xs font-bold mb-2" style={{ color: e.color }}>Real Examples</div>
            <div className="space-y-2">
              {e.examples.map((ex) => (
                <div key={ex.co} className="flex gap-3 rounded-lg border border-border p-3" style={{ background: 'var(--color-surface)' }}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-mono text-xs font-bold" style={{ color: e.color }}>{ex.co}</span>
                      <span className="font-mono text-xs text-muted">→ {ex.buyer}</span>
                      <span className="font-mono text-xs font-bold text-primary">{ex.price}</span>
                      <span className="font-mono text-xs text-muted">({ex.year})</span>
                    </div>
                    <p className="font-body text-xs text-muted leading-4">{ex.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Due Diligence Checklist ──────────────────────────────────────────────────────
function DueDiligenceChecklist() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))
  const categories = [
    {
      name: 'Financials', color: '#4ADE80',
      items: [
        { id: 'f1', text: 'Last 3 years of audited financial statements (P&L, balance sheet, cash flow)' },
        { id: 'f2', text: 'Monthly MRR/ARR breakdown with churn and expansion revenue' },
        { id: 'f3', text: 'Cap table: all shareholders, option pools, SAFEs, convertible notes' },
        { id: 'f4', text: 'Revenue projections with underlying assumptions (defensible, not aspirational)' },
      ],
    },
    {
      name: 'Legal & IP', color: '#10A37F',
      items: [
        { id: 'l1', text: 'All IP assignments signed by founders and early employees' },
        { id: 'l2', text: 'Patent filings, trademarks, copyrights inventory' },
        { id: 'l3', text: 'Pending litigation or regulatory investigations (be upfront — it will come out)' },
        { id: 'l4', text: 'Material contracts: customer agreements, vendor contracts, partnership agreements' },
      ],
    },
    {
      name: 'Operations & Team', color: '#7C3AED',
      items: [
        { id: 'o1', text: 'Org chart with key person dependencies clearly identified' },
        { id: 'o2', text: 'Employee agreements, NDAs, non-competes (valid and enforceable in your state)' },
        { id: 'o3', text: 'Documented processes that don\'t live only in founders\' heads' },
        { id: 'o4', text: 'Data room with all above documents, organized and accessible within 24 hours of request' },
      ],
    },
  ]
  const total = categories.flatMap((c) => c.items).length
  const done = Object.values(checked).filter(Boolean).length

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Exit Readiness: Due Diligence Checklist</div>
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
          <motion.div className="h-full rounded-full" style={{ background: '#CCFF00' }}
            animate={{ width: `${(done / total) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>
        <span className="font-mono text-xs font-bold" style={{ color: '#4ADE80' }}>{done}/{total}</span>
      </div>
      <div className="space-y-5">
        {categories.map((cat) => (
          <div key={cat.name}>
            <div className="font-mono text-xs font-bold mb-2" style={{ color: cat.color }}>{cat.name}</div>
            <div className="space-y-2">
              {cat.items.map((item) => (
                <button key={item.id} onClick={() => toggle(item.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left border transition-all duration-200"
                  style={{ background: checked[item.id] ? `${cat.color}08` : 'var(--color-surface)', borderColor: checked[item.id] ? `${cat.color}40` : 'var(--color-border)' }}>
                  <AnimatePresence mode="wait">
                    {checked[item.id]
                      ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={16} style={{ color: cat.color }} className="flex-shrink-0" /></motion.div>
                      : <motion.div key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Circle size={16} className="text-muted flex-shrink-0" /></motion.div>
                    }
                  </AnimatePresence>
                  <span className="font-body text-xs leading-5" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{item.text}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {done === total && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl p-4 border text-center" style={{ borderColor: 'rgba(204,255,0,0.4)', background: 'rgba(204,255,0,0.08)' }}>
          <div className="text-2xl mb-1">🏆</div>
          <div className="font-sans font-bold text-sm text-primary mb-1">Your data room is exit-ready.</div>
          <div className="font-mono text-xs text-muted">Companies that close exits in under 90 days typically have all of this organized before the first buyer call.</div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ─── Teaching 12: Full Section ─────────────────────────────────────────────────────
function TeachingSection12() {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.06) 0%, rgba(16,163,127,0.04) 100%)', border: '1px solid rgba(204,255,0,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#CCFF00', boxShadow: '0 0 16px rgba(204,255,0,0.25)' }}>
            <BookOpen size={18} className="text-black" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#4ADE80' }}>Teaching 12</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Exit Strategies</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          Every founder dreams of building something lasting — but even the most passionate entrepreneurs must eventually consider their exit.
          Whether you're aiming for acquisition, IPO, or another path, <strong className="text-primary">a well-planned exit is essential for realizing
          the value you've created,</strong> rewarding your team and investors, and setting up your company for the next chapter.
        </p>
      </div>

      <ExitTypesComparison />

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Exit Timing: When to Go</div>
        <div className="space-y-4">
          {[
            { icon: '📈', color: '#22c55e', title: 'When you\'re growing, not when you need to', body: "The best exits happen when you have leverage. Instagram sold at $1B when they had 30M users and accelerating growth — not when they needed capital. WhatsApp sold at $19B with 450M users and no sign of slowing. Acquirers pay premiums for momentum, not distress." },
            { icon: '⏰', color: '#D97706', title: 'Understand your market timing window', body: "Public markets open and close. 2021 was an exceptional IPO window — Coinbase, Robinhood, Duolingo. 2022–2023 the window nearly closed. Private M&A is more consistent but also follows cycles. Know where your sector is in its cycle before starting the process." },
            { icon: '🧭', color: '#7C3AED', title: 'Know what you want before the offer arrives', body: "The worst time to decide what you want from an exit is when you have a term sheet in front of you. Define your personal goal (liquidity? legacy? next chapter?), your team's goal, and your investors' expectations before the first buyer meeting. Misalignment mid-deal kills transactions." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-4 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
              <div className="text-2xl flex-shrink-0">{item.icon}</div>
              <div>
                <div className="font-sans font-bold text-sm text-primary mb-1">{item.title}</div>
                <p className="font-body text-xs leading-5 text-muted">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DueDiligenceChecklist />

      <div className="rounded-2xl p-6 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.06), rgba(204,255,0,0.02))', border: '1px solid rgba(204,255,0,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Exit strategies are not an afterthought — they're an integral part of your startup journey from day one.",
            "The best exits are prepared, not improvised: keep your house in order, align your team, and know your options.",
            "Whether you exit through acquisition, IPO, or another route, your ultimate goal is to finish strong — rewarding everyone who helped build your company.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#CCFF00' }}>
                <span className="text-black font-mono text-xs font-bold">{i + 1}</span>
              </div>
              <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.75)' }}>{point}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

// ─── Series Complete Card ─────────────────────────────────────────────────────────
function SeriesComplete({ onClose }) {
  const chapters12 = ['Subscription', 'Marketplace', 'Freemium', 'API-First', 'On-Demand', 'Hardware', 'Second-Mover', 'Vertical Integration', 'Open Source', 'Decentralization', 'AI-Powered', 'Cautionary Tales']
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="rounded-2xl overflow-hidden mb-8"
      style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.07) 0%, rgba(16,163,127,0.05) 50%, rgba(0,82,255,0.05) 100%)', border: '2px solid rgba(204,255,0,0.35)' }}>
      <div className="p-8 text-center">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="text-5xl mb-4">🎓</motion.div>
        <div className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: '#4ADE80' }}>MBA Complete</div>
        <h2 className="font-sans font-black text-3xl text-primary mb-3">You've Finished the<br />Startup MBA</h2>
        <p className="font-body text-base leading-7 text-muted mb-8 max-w-xl mx-auto">
          Twelve chapters. Twelve business models. Fifty iconic companies. Hundreds of real decisions, pivots, and lessons.
          You now have the mental models that power the most successful startups in the world.
        </p>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mb-8">
          {chapters12.map((ch, i) => (
            <motion.div key={ch} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-lg border p-2 text-center" style={{ borderColor: 'rgba(204,255,0,0.2)', background: 'rgba(204,255,0,0.04)' }}>
              <div className="font-mono text-muted mb-0.5" style={{ fontSize: '10px' }}>Ch. {String(i + 1).padStart(2, '0')}</div>
              <div className="font-sans font-bold text-primary leading-tight" style={{ fontSize: '11px' }}>{ch}</div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={onClose} className="btn-blue px-6 py-3 text-sm">
            Back to All Chapters
          </button>
          <a href="https://www.linkedin.com/in/krisgreenwald" target="_blank" rel="noopener noreferrer"
            className="btn-ghost px-6 py-3 text-sm">
            Share on LinkedIn →
          </a>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Chapter 12 Reader ───────────────────────────────────────────────────────
export default function Chapter12Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: 'linear-gradient(to right, #ef4444, #CCFF00)' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch12-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#ef4444' }}>Chapter 12</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">The Startup Graveyard & Exit Strategies</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ color: '#ef4444', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>Chapter 12 of 13</span>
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
            <div className="section-label" style={{ color: '#ef4444' }}>Chapter 12 · Final Chapter</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              When the<br />Model Breaks
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Fab.com, MoviePass, Jawbone, and Webvan raised billions, moved fast — and failed.
              Their autopsies are the most important lessons in the book.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={800} suffix="M" prefix="$" label="Webvan raised before bankruptcy" color="#ef4444" />
              <AnimatedStat end={3} suffix="M subs" label="MoviePass peak (then -$109M/mo)" color="#F97316" />
              <AnimatedStat end={1} suffix="B+ valuation" prefix="$" label="Fab.com peak (then zero)" color="#D97706" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-10" />

          {/* ── FAILURE PATTERN MATRIX ────────────────── */}
          <FailurePatternMatrix />

          <div className="border-t border-border my-10" />

          {/* ── AUTOPSIES ─────────────────────────────── */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-4">
            <div className="section-label">Case Studies</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">Four Companies. Four Different Ways to Fail.</h2>
          </motion.div>

          <FailureAutopsy
            name="Fab.com" emoji="🛍️" color="#ef4444"
            peaked="2013" died="2015" raised="$336M" peakVal="$1B+"
            killers={[
              { title: 'Growth at all costs', detail: 'Lavish spending on marketing, logistics, and international offices before nailing core value proposition.' },
              { title: 'Losing the core customer', detail: 'Original audience loved curated, limited-edition design. Fab diluted to generic goods. Loyal fans left.' },
              { title: 'Logistics overload', detail: 'Rapid expansion across continents led to costly errors, slow delivery, and mounting losses that couldn\'t be reversed.' },
            ]}
            lesson="Don't confuse momentum with mastery. Scale what works, not what's shiny. Obsess over your core customer before chasing the world."
            pivotThatCouldHaveSaved="Doubled down on curation and community — a premium, members-only design marketplace. Think Net-a-Porter for home goods. Instead, they chased Amazon's model with Amazon's logistics costs and none of Amazon's infrastructure advantages."
          />

          <MoviePassDeathSpiral />

          <FailureAutopsy
            name="MoviePass" emoji="🎬" color="#F97316"
            peaked="2018 (3M subscribers)" died="2019" raised="$300M+" peakVal="Helios & Matheson Analytics hit $3B market cap"
            killers={[
              { title: 'Unsustainable unit economics', detail: 'Paid full ticket price ($15) for every movie a subscriber watched. At avg 3.1 visits/month: -$36.50/user/month.' },
              { title: 'No leverage with partners', detail: 'Unlike Netflix with studios, MoviePass had zero negotiating power with theaters who saw them as a threat.' },
              { title: 'Erosion of trust', detail: 'Began blacking out popular movies and changing terms without warning. Churn skyrocketed once customers felt betrayed.' },
            ]}
            lesson="If your model depends on customers not using your product, it's not a model — it's a ticking time bomb. Your best customers must be your most profitable."
            pivotThatCouldHaveSaved="A premium, cinema-partner model: charge $35/month, negotiate 30% discounts from theaters in exchange for guaranteed volume, limit to 8 movies/month. Less users, positive unit economics, sustainable."
          />

          <FailureAutopsy
            name="Jawbone" emoji="📡" color="#D97706"
            peaked="2014–2015" died="2017" raised="$930M" peakVal="$3B+"
            killers={[
              { title: 'Product over market fit', detail: 'Beautiful hardware that failed to solve real user pain points. Trackers were elegant but buggy and unreliable — the core value was broken.' },
              { title: 'Ignored customer feedback', detail: 'Early adopters reported battery issues and syncing problems. Jawbone launched new devices instead of fixing the basics.' },
              { title: 'Death by competition', detail: 'Apple and Fitbit iterated fast. Jawbone\'s slow response and lack of loyal user base — built on reliability — meant no retention when competition intensified.' },
            ]}
            lesson="Don't fall in love with your technology. Fall in love with your customer's problem. The best product is the one people actually use and recommend."
            pivotThatCouldHaveSaved="Six months of emergency reliability fixes before any new product launches. Ship nothing new until the UP24 tracker had a 4-star average and <1% bug-report rate in the first 30 days. The core product needed to work."
          />

          <FailureAutopsy
            name="Webvan" emoji="🛒" color="#888"
            peaked="2000 (pre-launch)" died="2001" raised="$800M" peakVal="$1.2B IPO valuation"
            killers={[
              { title: 'Building for tomorrow, not today', detail: 'Vision was right — but 15 years early. Broadband was rare, smartphones didn\'t exist, customers weren\'t ready to buy groceries online.' },
              { title: 'Overbuilding infrastructure', detail: 'Built for national scale from day one. Sprawling warehouses, custom fleet, logistics network — $400M in fixed infrastructure before demand materialized.' },
              { title: 'No iterative validation', detail: 'Launched fully-built in 26 markets simultaneously. Never got the learnings that come from one working city before two, before ten.' },
            ]}
            lesson="Timing matters. Validate demand before you build the infrastructure for a market that may not exist yet. Webvan's successors (Instacart, DoorDash) waited for smartphones and density."
            pivotThatCouldHaveSaved="Start with one ZIP code. Prove unit economics at the neighborhood level. Use local delivery partners instead of owned infrastructure. Webvan's insight was correct — their execution timeline was a decade too early."
          />

          <div className="border-t border-border my-12" />

          {/* ── WARNING SIGNALS ───────────────────────── */}
          <WarningSignalsChecker />

          {/* ── CONTRARIAN WISDOM ─────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="my-8 rounded-2xl border p-6" style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.04)' }}>
            <div className="section-label" style={{ color: '#ef4444' }}>Contrarian Wisdom</div>
            <h3 className="font-sans font-bold text-xl text-primary mb-4">When to Hit Pause</h3>
            <div className="space-y-3">
              {[
                'If your best customers are leaving, fix retention before chasing growth.',
                'If your margins shrink as you grow, rethink your unit economics — more scale won\'t fix negative gross margin.',
                'If you\'re spending more on acquiring users than you\'ll ever make back, stop and reassess before the next campaign.',
                'If you\'re building for a market that doesn\'t exist yet, find your beachhead and validate demand with minimal infrastructure.',
              ].map((w, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-lg flex-shrink-0">🚫</span>
                  <p className="font-body text-sm leading-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>{w}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <TranslatorNote color="#ef4444"
            note="I've seen versions of all four failure patterns from the inside of large companies. At Microsoft, we built products for markets that didn't exist yet (remember Courier? Kin?), ignored customer feedback on core reliability issues (early Surface tablets), and competed on features rather than fixing fundamentals. The difference between a billion-dollar company making these mistakes and a startup making them: startups run out of money first. The lesson isn't 'don't make mistakes.' It's 'make recoverable mistakes, not existential ones.' Overbuilding infrastructure before demand exists is existential. Scaling marketing before fixing retention is existential. Negative unit economics at scale is existential. Everything else is learnable." />

          <div className="border-t border-border my-16" />

          {/* ── TEACHING 12 ───────────────────────────── */}
          <TeachingSection12 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL REFLECTION ──────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-10" style={{ background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="The world needs bold builders. But it also needs wise ones." color="#ef4444" />
            <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Every founder dreams of building the next unicorn. But not all growth is good, not all models scale,
              and not every market is ready for disruption. Before you build, before you scale, before you spend —
              ground yourself in reality.
            </p>
            <div className="space-y-3">
              {[
                'Am I solving a burning problem for real people — not a problem I imagined they have?',
                'Do my numbers work at scale, not just on paper?',
                'Am I listening to my customers — or just to my own hype?',
              ].map((q, i) => (
                <div key={i} className="flex gap-3 items-start p-3 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
                  <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: '#ef4444' }}>
                    <span className="text-white font-mono text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="font-body text-sm leading-5 text-muted">{q}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── UP NEXT ───────────────────────────── */}
          {onNavigate && (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-2xl border p-8 mb-8 text-center"
              style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.06), rgba(204,255,0,0.02))', borderColor: 'rgba(204,255,0,0.3)' }}>
              <div className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#4ADE80' }}>Up Next</div>
              <h3 className="font-sans font-black text-2xl text-primary mb-2">Chapter 13 — Bonus</h3>
              <p className="font-body text-sm text-muted mb-6">
                Building Your Startup Playbook — blending every model, the 5-step founder framework, your self-assessment, and the grand finale.
              </p>
              <button onClick={onNavigate} className="btn-blue px-8 py-3 text-sm">
                Read Chapter 13 →
              </button>
            </motion.div>
          )}

        </article>
      </div>
    </motion.div>
  )
}
