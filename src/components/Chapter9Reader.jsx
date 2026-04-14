import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Users, Heart, Star } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#00ED64', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#00ED64' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#00ED64' }) {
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

// ─── Open Source Revenue Models ───────────────────────────────────────────────────
function OSRevenueModels() {
  const [active, setActive] = useState(0)
  const models = [
    {
      name: 'Support & Services', color: '#00ED64', emoji: '🔧',
      who: 'Red Hat, early MongoDB',
      how: 'Give away the software; charge for expert support, training, and consulting contracts.',
      pros: ['Easy to start', 'Strong community signal', 'Enterprise budgets are large'],
      cons: ['Doesn\'t scale (human-hours limited)', 'Commoditized by cloud providers', 'Low gross margin (70–80% COGS)'],
      ceiling: 'Medium — $200M–$500M ARR before hitting headcount ceiling',
    },
    {
      name: 'Open Core', color: '#FC6D26', emoji: '🔓',
      who: 'GitLab, Elastic, HashiCorp',
      how: 'Core product is free and open. Enterprise features (SSO, compliance, audit logs, advanced security) are paid.',
      pros: ['High NPS from community', 'Natural enterprise upsell path', 'Community builds the base layer for you'],
      cons: ['Hard to define the line between free and paid', 'Risk of fork if community sees paywall as unfair', 'Requires two product roadmaps'],
      ceiling: 'High — $1B+ ARR possible (GitLab, HashiCorp prove it)',
    },
    {
      name: 'Cloud-First (DBaaS)', color: '#FEC514', emoji: '☁️',
      who: 'MongoDB Atlas, Elastic Cloud, Confluent',
      how: 'Open source drives adoption and trust. The monetized product is a fully managed cloud version — no ops, no upgrades, just scale.',
      pros: ['Software gross margins (75–85%)', 'Usage-based pricing scales with customer growth', 'Natural path from download to cloud'],
      cons: ['Requires massive cloud infra investment upfront', 'AWS/Azure/GCP will try to replicate you', 'Tension with self-hosted community'],
      ceiling: 'Very High — $2B+ ARR (MongoDB Atlas crossed $1.5B alone)',
    },
  ]
  const m = models[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The 3 Open Source Monetization Models</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Not all open source businesses are equal. The model you choose determines your ceiling.
      </p>
      <div className="flex gap-2 mb-5 flex-wrap">
        {models.map((mod, i) => (
          <button key={mod.name} onClick={() => setActive(i)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-mono text-xs font-bold border transition-all duration-200"
            style={{
              background: active === i ? mod.color : 'var(--color-surface)',
              borderColor: active === i ? mod.color : 'var(--color-border)',
              color: active === i ? (mod.color === '#FEC514' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>
            <span>{mod.emoji}</span> {mod.name}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${m.color}30` }}>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-xl">{m.emoji}</span>
            <span className="font-sans font-bold text-base text-primary">{m.name}</span>
            <span className="font-mono text-xs text-muted">· {m.who}</span>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-4">{m.how}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <div className="font-mono text-xs font-bold mb-2" style={{ color: '#00ED64' }}>Pros</div>
              <ul className="space-y-1">
                {m.pros.map((p) => (
                  <li key={p} className="flex gap-2 items-start"><span className="text-green-400 flex-shrink-0">+</span><span className="font-body text-xs leading-4 text-muted">{p}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-mono text-xs font-bold mb-2" style={{ color: '#ef4444' }}>Cons</div>
              <ul className="space-y-1">
                {m.cons.map((c) => (
                  <li key={c} className="flex gap-2 items-start"><span style={{ color: '#ef4444' }} className="flex-shrink-0">−</span><span className="font-body text-xs leading-4 text-muted">{c}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: m.color, background: `${m.color}10`, border: `1px solid ${m.color}25` }}>
            📈 Revenue ceiling: {m.ceiling}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── MongoDB Atlas Revenue Growth ────────────────────────────────────────────────
function MongoAtlasGrowth() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { y: '2017', onprem: 80, atlas: 20 },
    { y: '2018', onprem: 65, atlas: 35 },
    { y: '2019', onprem: 56, atlas: 44 },
    { y: '2020', onprem: 46, atlas: 54 },
    { y: '2021', onprem: 38, atlas: 62 },
    { y: '2022', onprem: 30, atlas: 70 },
    { y: '2023', onprem: 24, atlas: 76 },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">MongoDB Revenue Mix: Atlas vs On-Prem</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">The Cloud Crossover</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        By 2020, MongoDB Atlas (cloud) surpassed on-premises revenue. Today, Atlas drives 76%+ of revenue
        at software-level gross margins — proving that open source + cloud is the highest-ceiling model.
      </p>
      <div className="space-y-2 mb-6">
        {data.map((d, i) => (
          <div key={d.y}>
            <span className="font-mono text-xs text-muted mb-1 block">{d.y}</span>
            <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
              <motion.div style={{ background: '#888' }}
                initial={{ width: 0 }} animate={animated ? { width: `${d.onprem}%` } : { width: 0 }}
                transition={{ duration: 0.9, delay: i * 0.1 }} className="flex items-center justify-end px-2">
                {d.onprem > 20 && <span className="font-mono text-white text-xs font-bold">{d.onprem}%</span>}
              </motion.div>
              <motion.div style={{ background: '#00ED64' }}
                initial={{ width: 0 }} animate={animated ? { width: `${d.atlas}%` } : { width: 0 }}
                transition={{ duration: 0.9, delay: i * 0.1 + 0.05 }} className="flex items-center px-2">
                {d.atlas > 20 && <span className="font-mono text-black text-xs font-bold">{d.atlas}%</span>}
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        {[{ color: '#888', label: 'On-premises (subscription + services)' }, { color: '#00ED64', label: 'Atlas (cloud managed service)' }].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
            <span className="font-mono text-xs text-muted">{l.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── GitLab Open Core Breakdown ───────────────────────────────────────────────────
function GitLabOpenCore() {
  const tiers = [
    {
      tier: 'Free (CE)', color: '#FC6D26', users: '30M+ developers', emoji: '🆓',
      features: ['Source code management', 'CI/CD pipelines', 'Issue tracking', 'Merge requests', 'Container registry', 'Pages & wiki'],
    },
    {
      tier: 'Premium ($29/user/mo)', color: '#FC8A54', users: 'SMBs & scale-ups', emoji: '⭐',
      features: ['Code owners', 'SAML/SSO auth', 'Priority support', 'Multiple approvers', 'Audit events (90 days)', 'Deploy freeze windows'],
    },
    {
      tier: 'Ultimate ($99/user/mo)', color: '#4ADE80', users: 'Enterprises (Goldman Sachs, etc.)', emoji: '🏆',
      features: ['Security dashboards', 'Dependency scanning', 'DAST/SAST/fuzzing', 'Compliance pipelines', 'Unlimited audit events', 'AI code suggestions'],
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">GitLab's Open Core Ladder</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        30M developers use Free. A fraction pay $29. A smaller fraction pay $99. The community builds trust at every level — the enterprise tier is where the margin lives.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tiers.map((t, i) => (
          <motion.div key={t.tier} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.12 }}
            className="rounded-xl border p-4" style={{ borderColor: `${t.color}30`, background: `${t.color}06` }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{t.emoji}</span>
              <div className="font-mono text-xs font-bold" style={{ color: t.color === '#CCFF00' ? '#CCFF00' : t.color }}>{t.tier}</div>
            </div>
            <div className="font-mono text-xs text-muted mb-3">{t.users}</div>
            <ul className="space-y-1">
              {t.features.map((f) => (
                <li key={f} className="flex gap-1.5 items-center">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: t.color }} />
                  <span className="font-body text-xs text-muted leading-4">{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">GitLab has ~9% paid conversion. In OSS, that's exceptional. Free tier is the world's best sales funnel.</p>
    </motion.div>
  )
}

// ─── Elastic Licensing Timeline ───────────────────────────────────────────────────
function ElasticLicensingTimeline() {
  const events = [
    { y: '2010', title: 'Elasticsearch launches', detail: 'Shay Banon releases Elasticsearch under Apache 2.0 — completely free, no restrictions on commercial use. Downloads explode.', color: '#FEC514', icon: '🚀' },
    { y: '2014', title: 'Elastic founded & IPO path', detail: 'Company formed around Elasticsearch, Kibana, Logstash, Beats. The "ELK Stack" becomes the most popular log analysis platform in the world.', color: '#FEC514', icon: '📈' },
    { y: '2018', title: 'Elastic IPO', detail: 'Raises $252M in IPO at $36/share. Stock doubles on day one. Market validates open source monetization at scale.', color: '#FEC514', icon: '🎉' },
    { y: '2021', title: 'License change — the war begins', detail: 'Elastic switches from Apache 2.0 to SSPL and Elastic License — preventing AWS from reselling Elasticsearch as a service. AWS forks the project as "OpenSearch."', color: '#ef4444', icon: '⚡' },
    { y: '2021', title: 'OpenSearch fork by AWS', detail: 'Amazon maintains the Apache 2.0 fork. Community splits. Some see Elastic as "going corporate." Others see it as protecting their livelihood from a trillion-dollar competitor.', color: '#ef4444', icon: '🔀' },
    { y: '2023+', title: 'Elastic Cloud grows despite controversy', detail: 'Elastic Cloud revenue accelerates. Enterprise customers stick with Elastic for support, security, and managed experience. The licensing move protected revenue while community debates raged.', color: '#00ED64', icon: '✅' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 relative pl-10">
      <div className="section-label">The Elastic Licensing War</div>
      <div className="absolute left-3 top-6 bottom-4 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
      <div className="space-y-4">
        {events.map((e, i) => (
          <motion.div key={`${e.y}-${i}`} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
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

// ─── Community Flywheel ───────────────────────────────────────────────────────────
function CommunityFlywheel() {
  const [step, setStep] = useState(0)
  const steps = [
    { label: 'Download & Use', icon: '⬇️', color: '#00ED64', detail: 'Free access creates zero friction. MongoDB, Elasticsearch, and GitLab are downloaded billions of times before a dollar is charged. The barrier to entry is zero.' },
    { label: 'Contribute & Fix', icon: '🔧', color: '#FC6D26', detail: 'Power users find bugs and submit PRs. This creates a distributed R&D team the company doesn\'t have to pay. MongoDB\'s community has submitted thousands of improvements to the driver ecosystem.' },
    { label: 'Evangelize & Teach', icon: '📣', color: '#FEC514', detail: 'Developers who benefit from open source tools blog, tweet, and speak at conferences. Elastic\'s community-produced tutorials outpace the official docs 10:1. This is organic growth.' },
    { label: 'Enterprise Adopts', icon: '🏢', color: '#4F43C8', detail: 'Companies already using the open-source tool in production become enterprise sales leads. GitLab\'s enterprise reps start conversations with "we see 5,000 developers in your company already use the free tier."' },
    { label: 'Enterprise Upgrades', icon: '💰', color: '#4ADE80', detail: 'Enterprise pays for managed cloud, premium features, SLA, support. MongoDB Atlas, Elastic Cloud, GitLab Ultimate. Pure software margin on a relationship the community established for free.' },
  ]

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2500)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Open Source Community Flywheel</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        The model compounds. Every free user is a potential contributor. Every contributor is a potential ambassador. Every ambassador generates enterprise leads. Click any step to pause.
      </p>
      <div className="grid grid-cols-5 gap-1 mb-5">
        {steps.map((s, i) => (
          <motion.button key={s.label} onClick={() => setStep(i)}
            animate={{ borderColor: step === i ? s.color : 'var(--color-border)', background: step === i ? `${s.color}10` : 'var(--color-surface)' }}
            className="rounded-xl border p-2 text-center cursor-pointer transition-colors flex flex-col items-center gap-1">
            <span className="text-lg">{s.icon}</span>
            <span className="font-mono text-xs leading-tight" style={{ color: step === i ? s.color : 'rgb(var(--text-primary) / 0.5)', fontSize: '10px' }}>{s.label}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: `${steps[step].color}30` }}>
          <div className="font-mono text-xs font-bold mb-2" style={{ color: steps[step].color }}>{steps[step].label}</div>
          <p className="font-body text-sm leading-6 text-muted">{steps[step].detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 9: Creator Economy Size Chart ───────────────────────────────────────
function CreatorEconomySize() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const data = [
    { y: '2019', val: 38, color: '#EC4899' },
    { y: '2020', val: 55, color: '#EC4899' },
    { y: '2021', val: 74, color: '#EC4899' },
    { y: '2022', val: 104, color: '#F472B6' },
    { y: '2023', val: 127, color: '#4ADE80' },
    { y: '2025E', val: 192, color: '#4ADE80' },
  ]
  const max = 192

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Creator Economy Market Size</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">$192B by 2025 — Bigger Than Hollywood</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        The creator economy has grown faster than any media segment in history. As platforms like Patreon, Substack, and OnlyFans proliferate, the question for founders is: how do you build the culture that attracts and retains the creators who matter?
      </p>
      <div className="flex items-end gap-3 h-36 mb-4">
        {data.map((d, i) => (
          <div key={d.y} className="flex-1 flex flex-col items-center gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: d.color }}>${d.val}B</span>
            <div className="w-full rounded-t-lg" style={{ background: 'var(--color-surface-3)', height: '112px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <motion.div className="w-full rounded-t-lg" style={{ background: d.color }}
                initial={{ height: 0 }} animate={animated ? { height: `${(d.val / max) * 112}px` } : { height: 0 }}
                transition={{ duration: 0.9, delay: i * 0.12 }} />
            </div>
            <span className="font-mono text-xs text-muted">{d.y}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        {[{ color: '#EC4899', label: 'Historical' }, { color: '#4ADE80', label: 'Projected / Current' }].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
            <span className="font-mono text-xs text-muted">{l.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 9: Platform Comparison ─────────────────────────────────────────────
function CreatorPlatformComparison() {
  const platforms = [
    {
      name: 'Patreon', color: '#FF424D', emoji: '🎨',
      model: 'Membership subscriptions', take: '5–12%', creators: '250K+ active', focus: 'Recurring fan support',
      culture: 'Empowerment, flexibility, creator-first decisions. Product team openly solicits creator feedback. Annual creator summit.',
      moat: 'Deepest creator relationships in recurring memberships',
    },
    {
      name: 'Substack', color: '#FF6719', emoji: '📝',
      model: 'Paid newsletter subscriptions', take: '10%', creators: '35K+ paid writers', focus: 'Writer independence',
      culture: 'Freedom of expression, transparency on policy changes. Controversial stances (allowing political content) explained publicly by founders.',
      moat: 'Owned email list stays with creator — portable, not platform-locked',
    },
    {
      name: 'OnlyFans', color: '#00AFF0', emoji: '🔵',
      model: 'Pay-per-view + subscriptions', take: '20%', creators: '2M+ creators', focus: 'Creator safety & payment reliability',
      culture: 'Reversed content ban after creator backlash (2021). Leadership decisions explicitly tied to creator feedback. Heavy investment in payment infrastructure.',
      moat: 'Payment reliability & privacy infrastructure — uniquely hard to replicate',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Creator Platform Culture Comparison</div>
      <div className="space-y-4">
        {platforms.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-5" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="text-2xl">{p.emoji}</span>
              <div>
                <div className="font-sans font-bold text-base text-primary">{p.name}</div>
                <div className="font-mono text-xs text-muted">{p.model} · {p.take} take rate · {p.creators}</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="font-mono text-xs font-bold mb-1" style={{ color: p.color }}>Culture approach</div>
                <p className="font-body text-xs leading-5 text-muted">{p.culture}</p>
              </div>
              <div>
                <div className="font-mono text-xs font-bold mb-1" style={{ color: p.color }}>Real moat</div>
                <p className="font-body text-xs leading-5 text-muted">{p.moat}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Teaching 9: Leadership Framework Builder ─────────────────────────────────────
function LeadershipFramework() {
  const [active, setActive] = useState(0)
  const principles = [
    {
      num: '01', color: '#EC4899', icon: <Users size={14} />, title: 'Empower Over Control',
      body: 'Traditional command-and-control fails in creator platforms. Patreon\'s leadership team measures product success by creator earnings growth, not platform revenue. When creator earnings go up, everything follows. Design your metrics around creator success first.',
      question: 'Does your success metric directly correlate with creator success?',
    },
    {
      num: '02', color: '#FC6D26', icon: <Heart size={14} />, title: 'Community First, Then Company',
      body: 'Substack positions policy as "in service of writers" — not "in service of growth." When they decided to allow controversial content, they published a long essay explaining the values behind the decision. Your community doesn\'t need you to be perfect. They need you to be honest.',
      question: 'When you make a hard decision, do you explain the values behind it publicly?',
    },
    {
      num: '03', color: '#FEC514', icon: <Star size={14} />, title: 'Mission as Recruiting Magnet',
      body: 'The best employees in the creator economy don\'t just want a salary. They want to work somewhere their impact is visible and meaningful. Patreon\'s mission — "fund the creative class" — attracts product managers who genuinely care about writer and musician livelihoods. Mission is the cheapest recruiting tool you have.',
      question: 'Can every employee tell you how their work directly helps a creator succeed?',
    },
    {
      num: '04', color: '#00ED64', icon: <Users size={14} />, title: 'Feedback Loops Are the Product',
      body: 'OnlyFans reversed a ban on explicit content in 2021 after creator backlash — within a week. That responsiveness is itself a product feature. Creator platforms that institutionalize feedback (creator councils, bug bounties for policy suggestions, quarterly creator surveys) retain creators better than those that don\'t.',
      question: 'How many creator feedback sessions has your leadership team attended this quarter?',
    },
    {
      num: '05', color: '#4ADE80', icon: <Star size={14} />, title: 'Culture Is Retention',
      body: 'A creator who has built a community on your platform faces friction in switching. But culture — the feeling of being valued, heard, and protected — is what keeps them from even considering it. Patreon\'s highest-earning creators stay not because switching is hard, but because they feel like partners, not products.',
      question: 'Would your top creators describe themselves as partners or customers?',
    },
  ]
  const a = principles[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Leadership Framework for Creator Platforms</div>
      <div className="flex gap-1 mb-5 flex-wrap">
        {principles.map((p, i) => (
          <button key={p.num} onClick={() => setActive(i)}
            className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all duration-200 border"
            style={{
              background: active === i ? p.color : 'var(--color-surface)',
              borderColor: active === i ? p.color : 'var(--color-border)',
              color: active === i ? (p.color === '#CCFF00' || p.color === '#FEC514' ? '#000' : '#fff') : 'rgb(var(--text-primary) / 0.6)',
            }}>{p.num}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5" style={{ background: 'var(--color-surface)', borderColor: `${a.color}30` }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${a.color}20`, color: a.color }}>{a.icon}</div>
            <div>
              <div className="font-mono text-xs text-muted">{a.num}</div>
              <div className="font-sans font-bold text-base text-primary">{a.title}</div>
            </div>
          </div>
          <p className="font-body text-sm leading-6 text-muted mb-3">{a.body}</p>
          <div className="font-mono text-xs px-3 py-2 rounded-lg" style={{ color: a.color, background: `${a.color}10`, border: `1px solid ${a.color}25` }}>
            🤔 Ask yourself: {a.question}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 9: Full Section ─────────────────────────────────────────────────────
function TeachingSection9() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))

  const checklistItems = [
    { id: 'empowerment', label: 'Does your company\'s primary success metric directly correlate with creator/community member success?' },
    { id: 'mission', label: 'Can every employee on your team articulate how their work helps a creator earn more or create better?' },
    { id: 'feedback', label: 'Do you have a formal, recurring feedback loop with your top creators (advisory council, monthly calls, etc.)?' },
    { id: 'transparency', label: 'When you make a controversial decision, do you explain the values behind it publicly — before a backlash forces you to?' },
    { id: 'ownership', label: 'Do creators own their data and audience list, or are they locked into your platform if they leave?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.06) 0%, rgba(252,109,38,0.04) 100%)', border: '1px solid rgba(236,72,153,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#EC4899', boxShadow: '0 0 16px rgba(236,72,153,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#EC4899' }}>Teaching 9</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Leadership & Culture</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          The creator economy has redefined what it means to lead. Startups like Patreon, Substack, and OnlyFans succeed
          not just by providing tools, but by <strong className="text-primary">empowering creators — individuals monetizing their
          talents and communities through digital platforms.</strong> Leadership is less about hierarchy and more about enabling,
          inspiring, and protecting a diverse, distributed network of creators.
        </p>
      </div>

      <CreatorEconomySize />
      <CreatorPlatformComparison />
      <LeadershipFramework />

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Lessons from the Field</div>
        <div className="space-y-4">
          {[
            { icon: <Users size={16} style={{ color: '#EC4899' }} />, color: '#EC4899', title: 'Listen, Then Lead', body: "The best creator economy leaders spend as much time listening as deciding. Patreon's product team reads creator forum posts daily. OnlyFans reversed a multi-million dollar policy decision in 5 days based on creator feedback. Feedback loops aren't a nice-to-have — they're the product." },
            { icon: <Heart size={16} style={{ color: '#FC6D26' }} />, color: '#FC6D26', title: 'Culture Is Your Moat', body: "In a world where creators can switch platforms, a strong supportive culture is your best retention strategy. Substack's highest-earning writers have turned down larger upfront advances from competitors because of the relationship and autonomy the platform provides. Culture compounds like equity." },
            { icon: <Star size={16} style={{ color: '#FEC514' }} />, color: '#FEC514', title: 'Lead by Example', body: "Founders who embody the company's values — by being accessible, transparent, and mission-driven — set the tone for the entire organization. Patreon's CEO Jack Conte is himself a creator (musician and YouTuber). He doesn't just serve creators — he is one. That authenticity is impossible to fake." },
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
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Creator Platform Culture Audit</h3>
        <div className="space-y-3 mb-6">
          {checklistItems.map((item, i) => (
            <motion.button key={item.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 border"
              style={{ background: checked[item.id] ? 'rgba(236,72,153,0.06)' : 'var(--color-surface)', borderColor: checked[item.id] ? 'rgba(236,72,153,0.35)' : 'var(--color-border)' }}>
              <AnimatePresence mode="wait">
                {checked[item.id]
                  ? <motion.div key="y" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><CheckCircle2 size={18} style={{ color: '#EC4899' }} className="flex-shrink-0" /></motion.div>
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
              <div className="text-2xl mb-1">🎨</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your creator culture is creator-first.</div>
              <div className="font-mono text-xs text-muted">The platforms that treat creators as partners — not users — win. You're building one.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} gap{checklistItems.filter((c) => !checked[c.id]).length !== 1 ? 's' : ''} remaining — creator churn is usually a culture failure, not a feature gap.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.06), rgba(236,72,153,0.02))', border: '1px solid rgba(236,72,153,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Leadership in the creator economy is about empowerment, transparency, and community — not control.",
            "A strong, values-driven culture attracts and retains both creators and employees.",
            "The platforms that thrive are those that treat creators as partners, not just users.",
          ].map((point, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: '#EC4899' }}>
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

// ─── Main Chapter 9 Reader ────────────────────────────────────────────────────────
export default function Chapter9Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#00ED64' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch9-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#00ED64' }}>Chapter 09</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Open Source Monetization</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">18 min read</span>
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
            <div className="section-label">Open Source Monetization</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Turning Community<br />into Capital
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              MongoDB, GitLab, and Elastic gave their product away for free — and built billion-dollar businesses.
              The community wasn't a liability. It was the moat.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={1.5} suffix="B+ ARR" label="MongoDB Atlas" color="#00ED64" decimals={1} />
              <AnimatedStat end={30} suffix="M+" label="GitLab developers" color="#FC6D26" />
              <AnimatedStat end={500} suffix="M+ downloads" label="Elasticsearch" color="#FEC514" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── OS REVENUE MODELS ─────────────────────── */}
          <OSRevenueModels />

          <div className="border-t border-border my-16" />

          {/* ── MONGODB ───────────────────────────────── */}
          <CompanyHeader emoji="🍃" name="MongoDB" year="New York · 2007"
            tagline="Gave the database away. Charged for the cloud. Built a $20B company." color="#00ED64" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2007, Dwight Merriman and Eliot Horowitz were facing a problem familiar to any fast-growing startup:
            their data infrastructure couldn't keep up. At DoubleClick, they'd seen firsthand how rigid, relational
            databases slowed innovation. What if there was a database as flexible as the web itself — open, scalable,
            and built for developers?
          </p>

          <PullQuote quote="We wanted to make a database that developers actually loved to use. But we knew we couldn't do it alone. We needed a community."
            author="Dwight Merriman, MongoDB Co-founder" color="#00ED64" />

          <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            MongoDB launched as open source, letting anyone download, use, and modify the code for free.
            Early revenue came from support contracts, but <strong className="text-primary">the real opportunity was managed services.</strong>{' '}
            In 2016, MongoDB launched Atlas — a fully managed cloud version that became the company's dominant revenue driver.
          </p>

          <MongoAtlasGrowth />

          <TranslatorNote color="#00ED64"
            note="At Microsoft, we struggled for years with this exact tension: Azure vs on-premises. The customers who moved to the cloud spent more over time — but the on-premises customers felt like they were being abandoned. MongoDB's Atlas transition is the cleanest execution of this I've seen: they never deprecated the on-premises product, they just made the cloud version significantly better. The data did the convincing. By 2020, developers were choosing Atlas not because on-prem was abandoned — but because Atlas was genuinely better. That's the lesson: don't push customers to the cloud. Build cloud so good they pull themselves." />

          <div className="border-t border-border my-16" />

          {/* ── GITLAB ────────────────────────────────── */}
          <CompanyHeader emoji="🦊" name="GitLab" year="San Francisco · 2011"
            tagline="Open source. Fully remote. Everything public. The handbook became the product." color="#FC6D26" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Sid Sijbrandij and Dmitriy Zaporozhets started GitLab as a side project in Ukraine, simply to manage code
            more efficiently. Open-sourced from day one. The company's real innovation was cultural: fully remote,
            employees in dozens of countries, and <strong className="text-primary">everything — roadmaps, handbooks, meeting notes — publicly available.</strong>
          </p>

          <PullQuote quote="Transparency is our superpower. It builds trust, inside and out."
            author="Sid Sijbrandij, GitLab CEO" color="#FC6D26" />

          <GitLabOpenCore />

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="my-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { val: '2,000+', label: 'Page public handbook', color: '#FC6D26' },
              { val: '300+', label: 'Countries with employees', color: '#FC8A54' },
              { val: '$14.4B', label: '2021 IPO valuation', color: '#FEC514' },
              { val: '9%', label: 'Free → paid conversion', color: '#00ED64' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border p-4 text-center" style={{ background: 'var(--color-surface)' }}>
                <div className="font-sans font-black text-2xl mb-1" style={{ color: s.color }}>{s.val}</div>
                <div className="font-mono text-xs text-muted leading-4">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <TranslatorNote color="#FC6D26"
            note="GitLab's public handbook is one of the most underrated competitive advantages in tech recruiting history. When a developer in Berlin or Lagos is evaluating where to work, GitLab shows them exactly how the company operates — hiring philosophy, review cadence, compensation philosophy, promotion criteria — before a single interview. Traditional companies hide all of this and then wonder why culture-fit interviews are poor signals. GitLab's radical transparency is also a forcing function for internal alignment: if it's in the handbook, the company has to live it. The handbook holds the company accountable in a way no all-hands presentation ever could." />

          <div className="border-t border-border my-16" />

          {/* ── ELASTIC ───────────────────────────────── */}
          <CompanyHeader emoji="🔍" name="Elastic" year="Amsterdam · 2012"
            tagline="Built to help a chef organize recipes. Became the backbone of search at Netflix, Uber, and Wikipedia." color="#FEC514" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Shay Banon built the first version of Elasticsearch as a side project to help his wife organize recipes.
            It quickly became the backbone for search at companies like Wikipedia, Netflix, and Uber. Elastic's secret?
            Make it free, make it fast, and make it easy to integrate. The bigger challenge was monetization.
          </p>

          <PullQuote quote="We wanted to lower the barrier to entry for search. Open source was the only way."
            author="Shay Banon, Elastic Founder" color="#FEC514" />

          <ElasticLicensingTimeline />

          <TranslatorNote color="#FEC514"
            note="The Elastic-AWS licensing conflict is the defining open source business story of the 2020s. AWS built a managed Elasticsearch service, made hundreds of millions in revenue from it, and contributed almost nothing back to Elastic. Elastic's response — changing the license — was both principled and commercially rational. The interesting lesson: the Apache 2.0 license that made Elasticsearch ubiquitous also made it vulnerable to trillion-dollar cloud providers monetizing the community's work. Every open source founder should answer the license question before they go to market. It's not just legal — it's your business model." />

          <div className="border-t border-border my-16" />

          {/* ── COMMUNITY FLYWHEEL ────────────────────── */}
          <CommunityFlywheel />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🍃', company: 'MongoDB', color: '#00ED64', pivot: 'Nearly went proprietary-only',
                  detail: 'MongoDB briefly considered a proprietary-only model before betting on open source. The insight that changed the decision: the relational database incumbents (Oracle, SQL Server) had customer relationships that MongoDB couldn\'t buy. The only way in was community adoption — which required free.' },
                { emoji: '🦊', company: 'GitLab', color: '#FC6D26', pivot: 'Experimented with closed enterprise edition',
                  detail: 'GitLab experimented with a closed "enterprise edition" before doubling down on open core. The closed edition created internal conflict: contributors felt their work was being commercialized without their buy-in. The open core model resolved the tension — community builds the foundation, enterprise pays for the penthouse.' },
                { emoji: '🔍', company: 'Elastic', color: '#FEC514', pivot: 'Nearly spun out its cloud business',
                  detail: 'Elastic nearly spun out Elastic Cloud as a separate entity to accelerate investment and growth. The decision to keep it in-house — maintaining quality control and preventing the brand split — was validated when cloud revenue eventually surpassed on-prem, making Elastic worth more as one entity.' },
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

          {/* ── TEACHING 9 ────────────────────────────── */}
          <TeachingSection9 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(0,237,100,0.05)', border: '1px solid rgba(0,237,100,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="If you want to go fast, go alone. If you want to go far, go together."
              author="Sid Sijbrandij, GitLab CEO" color="#00ED64" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              Open source isn't just a distribution strategy — it's a philosophy. The startups that win are those
              that build with, and for, their communities — turning users into evangelists and contributors
              into co-founders.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🆓', color: '#00ED64', title: 'Free is a funnel', body: "Zero barrier to entry means massive top-of-funnel. MongoDB Atlas's 1M+ downloads were the most effective sales campaign in database history. Free users become paid customers, champions, and recruiting leads." },
                { icon: '🌍', color: '#FC6D26', title: 'Community is R&D', body: "GitLab's 3,000+ community contributors improve the product faster than any internal team could. MongoDB's driver ecosystem (Python, Java, Node.js) was built largely by community members who needed it." },
                { icon: '☁️', color: '#FEC514', title: 'Cloud is the business', body: "The open source project is the best lead generation tool ever invented. MongoDB Atlas, Elastic Cloud, and GitLab SaaS are where the margin lives. Free drives trust. Cloud captures value." },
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
                  Chapter 10: Decentralized Models →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 10: Decentralized Models</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Coinbase, OpenSea &amp; Helium — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
