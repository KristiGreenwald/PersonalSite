import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Brain, Shield, RefreshCw } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function AnimatedStat({ end, prefix = '', suffix = '', label, color = '#10A37F', decimals = 0 }) {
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

function PullQuote({ quote, author, color = '#10A37F' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#10A37F' }) {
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

// ─── AI Model Capabilities Timeline ──────────────────────────────────────────────
function AICapabilitiesTimeline() {
  const [active, setActive] = useState(null)
  const milestones = [
    { y: '2018', model: 'GPT-1', co: 'OpenAI', color: '#10A37F', params: '117M', cap: 'Basic text completion. Proved transformers could generate coherent paragraphs.', impact: 'Research landmark — not publicly released.' },
    { y: '2019', model: 'GPT-2', co: 'OpenAI', color: '#10A37F', params: '1.5B', cap: 'Convincing essays and articles. OpenAI initially staged release citing "misuse concerns" — the first AI safety standoff.', impact: 'Launched the AI safety policy conversation.' },
    { y: '2020', model: 'GPT-3', co: 'OpenAI', color: '#10A37F', params: '175B', cap: 'Code, poetry, legal briefs, math. Few-shot learning. Jasper and 300+ startups built on it within months.', impact: 'Spawned the LLM API economy.' },
    { y: '2021', model: 'Codex', co: 'OpenAI', color: '#10A37F', params: '12B (fine-tuned)', cap: 'Natural language to code. GitHub Copilot launched on Codex. First AI pair programmer at scale.', impact: '1M+ developers using Copilot within months of launch.' },
    { y: '2022', model: 'Claude 1', co: 'Anthropic', color: '#D97706', params: 'Undisclosed', cap: 'Constitutional AI training. Safer outputs, less sycophancy. Built for enterprise trust.', impact: 'Validated Constitutional AI as a viable alignment approach.' },
    { y: '2022', model: 'ChatGPT (GPT-3.5)', co: 'OpenAI', color: '#10A37F', params: '175B fine-tuned', cap: 'RLHF-tuned conversational AI. 1M users in 5 days. 100M users in 2 months. Fastest product ever to 100M.', impact: 'Mainstream AI adoption. Changed every product roadmap on earth.' },
    { y: '2023', model: 'GPT-4', co: 'OpenAI', color: '#10A37F', params: '~1T (estimated)', cap: 'Multimodal (image + text). Bar exam top 10%. Medical licensing. Passes most professional credential tests.', impact: 'Raised question: which cognitive tasks can\'t AI do?' },
    { y: '2023', model: 'Claude 2 / 3', co: 'Anthropic', color: '#D97706', params: 'Undisclosed', cap: '200K context window. Outperforms GPT-4 on reasoning benchmarks. Enterprise adoption surges.', impact: 'Anthropic becomes the enterprise-safe alternative to OpenAI.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">AI Capabilities Leap: 2018–2023</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Click any model to see what it could do — and what business opportunity it unlocked.
      </p>
      <div className="relative pl-8">
        <div className="absolute left-3 top-1 bottom-1 w-0.5 rounded-full" style={{ background: 'var(--color-border-bright)' }} />
        <div className="space-y-2">
          {milestones.map((m, i) => (
            <motion.div key={`${m.y}-${m.model}`} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative">
              <div className="absolute -left-6 w-3 h-3 rounded-full border-2 mt-3"
                style={{ background: m.color, borderColor: 'var(--color-base)' }} />
              <button onClick={() => setActive(active === i ? null : i)} className="w-full text-left">
                <div className="rounded-xl border border-border p-3 transition-all"
                  style={{ background: active === i ? `${m.color}08` : 'var(--color-surface)', borderColor: active === i ? `${m.color}40` : 'var(--color-border)' }}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs text-muted">{m.y}</span>
                    <span className="font-mono text-xs font-bold" style={{ color: m.color }}>{m.model}</span>
                    <span className="font-mono text-xs text-muted">— {m.co}</span>
                    <span className="font-mono text-xs text-muted ml-auto">{m.params} params</span>
                  </div>
                  <AnimatePresence>
                    {active === i && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mt-2 pt-2 border-t" style={{ borderColor: `${m.color}30` }}>
                        <p className="font-body text-xs leading-5 text-muted mb-2">{m.cap}</p>
                        <div className="font-mono text-xs px-2 py-1 rounded inline-block" style={{ color: m.color, background: `${m.color}10`, border: `1px solid ${m.color}20` }}>
                          💡 {m.impact}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ─── AI Platform Layer Diagram ────────────────────────────────────────────────────
function AIPlatformLayers() {
  const [hovered, setHovered] = useState(null)
  const layers = [
    {
      level: 'Layer 4: Applications', color: '#7C3AED', companies: ['Jasper', 'GitHub Copilot', 'Notion AI', 'Harvey (legal AI)', 'Cursor', 'Perplexity'],
      desc: 'Consumer and enterprise apps built on top of foundation models. Compete on UX, distribution, and vertical expertise — not model quality.',
      margin: 'Low-medium (15–40% gross margin). Commoditized if foundation model releases same feature.',
    },
    {
      level: 'Layer 3: Fine-tuning & Orchestration', color: '#D97706', companies: ['LangChain', 'Lllama Index', 'Hugging Face', 'Weights & Biases', 'Cohere'],
      desc: 'Tools that help developers fine-tune, evaluate, and orchestrate AI models. Essential infrastructure layer — less glamorous, very durable.',
      margin: 'Medium (40–65%). Infrastructure tools with high switching cost once embedded.',
    },
    {
      level: 'Layer 2: Foundation Model APIs', color: '#10A37F', companies: ['OpenAI (GPT-4)', 'Anthropic (Claude)', 'Google (Gemini)', 'Meta (Llama)', 'Mistral'],
      desc: 'The models themselves, served via API. OpenAI and Anthropic charge per token. Enormous capital requirements — but enormous moat if you can get there.',
      margin: 'High potential (60–80%)  — but training costs are enormous and price compression is fast.',
    },
    {
      level: 'Layer 1: Compute Infrastructure', color: '#0052FF', companies: ['NVIDIA (GPUs)', 'AWS / Azure / GCP', 'CoreWeave', 'Lambda Labs'],
      desc: 'The hardware and cloud compute that powers everything above. NVIDIA\'s H100 chips define AI capability limits. No AI company avoids this layer.',
      margin: 'Very high (NVIDIA: ~75% gross margin on H100s). The toll booth on all AI development.',
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The AI Stack — Who Competes Where</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        The AI industry has four distinct layers. Where you sit determines your margin, moat, and capital requirements. Click to explore each layer.
      </p>
      <div className="space-y-2">
        {layers.map((l, i) => (
          <motion.button key={l.level} onClick={() => setHovered(hovered === i ? null : i)}
            initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="w-full rounded-xl border p-4 text-left transition-all duration-200"
            style={{
              background: hovered === i ? `${l.color}10` : 'var(--color-surface)',
              borderColor: hovered === i ? `${l.color}40` : 'var(--color-border)',
              borderLeftWidth: '3px',
              borderLeftColor: l.color,
            }}>
            <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
              <span className="font-mono text-xs font-bold" style={{ color: l.color }}>{l.level}</span>
              <div className="flex flex-wrap gap-1">
                {l.companies.slice(0, 4).map((c) => (
                  <span key={c} className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ background: `${l.color}12`, color: l.color }}>{c}</span>
                ))}
                {l.companies.length > 4 && <span className="font-mono text-xs text-muted">+{l.companies.length - 4}</span>}
              </div>
            </div>
            <AnimatePresence>
              {hovered === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden pt-2 border-t" style={{ borderColor: `${l.color}20` }}>
                  <p className="font-body text-xs leading-5 text-muted mb-2">{l.desc}</p>
                  <div className="font-mono text-xs px-2 py-1 rounded inline-block" style={{ color: l.color, background: `${l.color}10`, border: `1px solid ${l.color}20` }}>
                    📊 {l.margin}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <p className="font-mono text-xs text-muted mt-4">OpenAI and Anthropic compete at Layer 2. Jasper competes at Layer 4. Layer 2 has more moat. Layer 4 has faster time to revenue.</p>
    </motion.div>
  )
}

// ─── Constitutional AI Explainer ──────────────────────────────────────────────────
function ConstitutionalAI() {
  const [step, setStep] = useState(0)
  const steps = [
    { label: 'Write the Constitution', icon: '📜', color: '#D97706', detail: 'Anthropic defines a set of principles: "be honest," "avoid harm," "don\'t assist with illegal activity." This replaces thousands of manual human labels with a systematic framework.' },
    { label: 'Generate Responses', icon: '🤖', color: '#D97706', detail: 'The model generates an initial response to a prompt — including potentially harmful prompts used for stress-testing.' },
    { label: 'Self-Critique', icon: '🔍', color: '#D97706', detail: 'The model critiques its own response against the constitutional principles. "Is this harmful? Does it assist with illegal activity? Is it honest?" It flags its own violations.' },
    { label: 'Revise & Improve', icon: '✏️', color: '#D97706', detail: 'The model rewrites its response to comply with the principles. This generates thousands of (feedback, improved response) pairs automatically.' },
    { label: 'RLHF without humans', icon: '🎯', color: '#D97706', detail: 'The model trains on its own self-corrections. The result: a model aligned with human values at scale, without needing humans to label every edge case. This is the Constitutional AI breakthrough.' },
  ]

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2800)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">How Constitutional AI Works</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Anthropic's Safety Breakthrough</h3>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Traditional AI safety requires thousands of hours of human labeling. Constitutional AI replaces human labels with a set of written principles — then lets the model teach itself to follow them.
      </p>
      <div className="flex gap-1 mb-5 flex-wrap">
        {steps.map((s, i) => (
          <motion.button key={s.label} onClick={() => setStep(i)}
            animate={{ background: step === i ? '#D97706' : 'var(--color-surface)', borderColor: step === i ? '#D97706' : 'var(--color-border)' }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border font-mono text-xs font-bold transition-colors"
            style={{ color: step === i ? '#fff' : 'rgb(var(--text-primary) / 0.5)' }}>
            <span>{s.icon}</span>
            <span className="hidden sm:block">{s.label.split(' ')[0]}</span>
          </motion.button>
        ))}
      </div>
      <div className="flex gap-3 mb-4">
        {steps.map((_, i) => (
          <div key={i} className="flex-1 h-0.5 rounded-full transition-all duration-300"
            style={{ background: i <= step ? '#D97706' : 'var(--color-border)' }} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-4" style={{ background: 'var(--color-surface)', borderColor: '#D9770630' }}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{steps[step].icon}</span>
            <div className="font-sans font-bold text-base text-primary">{steps[step].label}</div>
          </div>
          <p className="font-body text-sm leading-6 text-muted">{steps[step].detail}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── AI Business Model Revenue Map ───────────────────────────────────────────────
function AIRevenueMap() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true) })
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])

  const companies = [
    {
      name: 'OpenAI', color: '#10A37F', revenue: '$2B+ ARR (2024)',
      streams: [
        { label: 'ChatGPT Plus ($20/mo)', pct: 35 },
        { label: 'Enterprise API (per-token)', pct: 45 },
        { label: 'Azure partnership (rev-share)', pct: 15 },
        { label: 'Other (plugins, GPT Store)', pct: 5 },
      ],
    },
    {
      name: 'Anthropic', color: '#D97706', revenue: '$850M ARR (2024)',
      streams: [
        { label: 'Enterprise API (Claude)', pct: 55 },
        { label: 'Claude.ai subscriptions', pct: 25 },
        { label: 'AWS Bedrock rev-share', pct: 18 },
        { label: 'Research contracts', pct: 2 },
      ],
    },
    {
      name: 'Jasper', color: '#7C3AED', revenue: '$125M ARR (2023)',
      streams: [
        { label: 'Creator plan ($49/mo)', pct: 40 },
        { label: 'Teams plan ($125/mo)', pct: 30 },
        { label: 'Business (enterprise)', pct: 25 },
        { label: 'API & partner integrations', pct: 5 },
      ],
    },
  ]

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">AI Company Revenue Mix</div>
      <div className="space-y-8">
        {companies.map((c) => (
          <div key={c.name}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans font-bold text-sm text-primary">{c.name}</span>
              <span className="font-mono text-xs font-bold" style={{ color: c.color }}>{c.revenue}</span>
            </div>
            <div className="h-6 flex rounded-full overflow-hidden gap-0.5 mb-2">
              {c.streams.map((s, i) => (
                <motion.div key={s.label} className="flex items-center justify-center"
                  style={{ background: `${c.color}${i === 0 ? 'FF' : i === 1 ? 'B0' : i === 2 ? '70' : '40'}` }}
                  initial={{ width: 0 }} animate={animated ? { width: `${s.pct}%` } : { width: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.1 }}>
                  {s.pct > 12 && <span className="font-mono text-white font-bold" style={{ fontSize: '9px' }}>{s.pct}%</span>}
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {c.streams.map((s, i) => (
                <div key={s.label} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-sm" style={{ background: `${c.color}${i === 0 ? 'FF' : i === 1 ? 'B0' : i === 2 ? '70' : '40'}` }} />
                  <span className="font-mono text-muted" style={{ fontSize: '10px' }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Jasper Template Engine ───────────────────────────────────────────────────────
function JasperTemplateEngine() {
  const categories = [
    { name: 'Marketing', color: '#7C3AED', templates: ['Blog Post (Beginner → Expert)', 'Facebook Ad Copy', 'Google Ads Headlines', 'Email Subject Lines', 'LinkedIn Post'], count: '47 templates' },
    { name: 'E-commerce', color: '#EC4899', templates: ['Amazon Product Description', 'Product Benefit Bullets', 'Review Response', 'Category Page SEO', 'Upsell Email'], count: '28 templates' },
    { name: 'Website', color: '#0052FF', templates: ['Landing Page Hero', 'Feature-Benefit Section', 'About Us Narrative', 'FAQ Builder', 'Call to Action'], count: '22 templates' },
    { name: 'Social', color: '#10A37F', templates: ['Instagram Caption', 'Twitter Thread', 'LinkedIn Article', 'YouTube Description', 'TikTok Script'], count: '31 templates' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The Jasper Template Strategy</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Templates as Distribution</h3>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Jasper's real insight: the bottleneck to AI adoption wasn't the technology — it was knowing what to ask for. Templates solved this. Each template is a pre-built prompt for a specific use case, removing the "blank prompt" problem for non-technical users.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {categories.map((cat, i) => (
          <motion.div key={cat.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans font-bold text-sm text-primary">{cat.name}</span>
              <span className="font-mono text-xs" style={{ color: cat.color }}>{cat.count}</span>
            </div>
            <ul className="space-y-1">
              {cat.templates.map((t) => (
                <li key={t} className="flex gap-1.5 items-center">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                  <span className="font-body text-xs text-muted leading-4">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 rounded-xl px-4 py-3 border font-mono text-xs" style={{ background: 'rgba(124,58,237,0.06)', borderColor: 'rgba(124,58,237,0.25)', color: '#7C3AED' }}>
        Each template is a pre-optimized prompt plus a UX wrapper. Jasper's real product isn't the AI — it's the 128+ templates that make AI accessible without prompt engineering skills.
      </div>
    </motion.div>
  )
}

// ─── Teaching 11: Pivot Decision Tree ────────────────────────────────────────────
function PivotDecisionTree() {
  const [answers, setAnswers] = useState({})
  const questions = [
    { id: 'q1', text: 'Has your product been in market for 6+ months with consistent marketing/sales effort?', key: 'time' },
    { id: 'q2', text: 'Have you interviewed 30+ customers in the past 3 months about the problem, not the product?', key: 'research' },
    { id: 'q3', text: 'Is your monthly churn above 5% (B2C) or 2% (B2B)?', key: 'churn' },
    { id: 'q4', text: 'Are your best customers using the product in a way you didn\'t design it for?', key: 'misuse' },
    { id: 'q5', text: 'Has a competitor shipped the same feature in the past 90 days that you thought was your moat?', key: 'compete' },
  ]

  const toggle = (id, val) => setAnswers((p) => ({ ...p, [id]: p[id] === val ? undefined : val }))
  const answered = Object.keys(answers).length
  const yesCount = Object.values(answers).filter((v) => v === 'yes').length

  const recommendation = answered < 3 ? null
    : yesCount >= 4 ? { label: '🔴 Strong Pivot Signal', note: "Multiple signals point to a significant strategy or product problem. Gather your team, review customer interview data, and define what you'd change if you started today. This isn't a tweak — it's a directional reset.", color: '#ef4444' }
    : yesCount === 3 ? { label: '🟡 Focused Iteration', note: "You have real problems but they're not existential. Pick the 1–2 metrics most broken and run 3 experiments in the next 30 days. If they don't move, revisit the bigger pivot question.", color: '#eab308' }
    : { label: '🟢 Stay the Course & Optimize', note: "Your signals are healthy. Resist the urge to pivot for momentum's sake. Double down on what's working, deepen customer relationships, and iterate fast. Most pivots happen too early, not too late.", color: '#22c55e' }

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Pivot Diagnostic</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">Should You Pivot?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Answer honestly. Every question is a validated signal that experienced founders use to make the pivot/iterate decision.
      </p>
      <div className="space-y-3 mb-6">
        {questions.map((q, i) => (
          <motion.div key={q.id} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <p className="font-body text-sm leading-5 text-muted mb-3">{q.text}</p>
            <div className="flex gap-2">
              {['yes', 'no'].map((opt) => (
                <button key={opt} onClick={() => toggle(q.id, opt)}
                  className="px-4 py-1.5 rounded-lg font-mono text-xs font-bold border transition-all duration-200"
                  style={{
                    background: answers[q.id] === opt ? (opt === 'yes' ? '#ef4444' : '#22c55e') : 'var(--color-surface-2)',
                    borderColor: answers[q.id] === opt ? (opt === 'yes' ? '#ef4444' : '#22c55e') : 'var(--color-border)',
                    color: answers[q.id] === opt ? '#fff' : 'rgb(var(--text-primary) / 0.6)',
                  }}>
                  {opt === 'yes' ? '✓ Yes' : '✗ No'}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {recommendation && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-xl border p-5" style={{ borderColor: `${recommendation.color}40`, background: `${recommendation.color}08` }}>
            <div className="font-sans font-bold text-base mb-2" style={{ color: recommendation.color }}>{recommendation.label}</div>
            <p className="font-body text-sm leading-6 text-muted">{recommendation.note}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 11: Pivot Types ─────────────────────────────────────────────────────
function PivotTypes() {
  const [active, setActive] = useState(0)
  const types = [
    {
      type: 'Market Pivot', color: '#10A37F', icon: '🗺️', rarity: 'Common',
      definition: 'Same product, different customer segment. You built something real — just for the wrong buyer.',
      example: 'Slack pivoted from internal gaming tool for Glitch (a failed game) to workplace communication. Same IRC-based messaging technology, radically different market.',
      bIndicator: 'Your best unsolicited users aren\'t who you designed for. Pay attention to who actually loves you.',
      bExample: 'B2B context: Notion was built for engineers as a wiki tool. Adoption exploded among product managers and marketers. Market pivot followed the users.',
    },
    {
      type: 'Product Pivot', color: '#D97706', icon: '🔧', rarity: 'Most dangerous',
      definition: 'Same market, different product. You understand the customer. You built the wrong solution.',
      example: 'YouTube started as a video dating site. Same market (people with cameras and internet), different product (general video sharing vs dating).',
      bIndicator: 'Customers love the problem you\'re solving but keep asking for a different form factor or workflow.',
      bExample: 'B2B context: HubSpot started as a pure blogging tool, then pivoted to full CRM suite after seeing that customers needed the full go-to-market stack, not just content.',
    },
    {
      type: 'Technology Pivot', color: '#7C3AED', icon: '⚙️', rarity: 'Opportunity-driven',
      definition: 'Same market and problem, new underlying technology. Usually triggered by a technology shift that makes a better solution possible.',
      example: 'Traditional GPS navigation pivoted to mobile-first (Google Maps/Waze) when smartphones changed the device constraint. Same market: drivers needing directions.',
      bIndicator: 'A new technology (AI, mobile, blockchain) lets you solve the same problem dramatically better or cheaper.',
      bExample: 'B2B context: Salesforce pivoted legacy CRM companies from on-premises to SaaS. Same problem (customer management), new delivery model (cloud).',
    },
    {
      type: 'Business Model Pivot', color: '#0052FF', icon: '💰', rarity: 'Less common',
      definition: 'Same product and market, different monetization model. You have adoption — just not revenue. Or revenue — just not margin.',
      example: 'Adobe pivoted from perpetual licenses ($1,200 one-time) to Creative Cloud subscriptions ($55/mo). Revenue nearly doubled and became more predictable.',
      bIndicator: 'You have strong usage but weak revenue. Or high sales but churn that kills LTV. The product is validated — the business model isn\'t.',
      bExample: 'B2B context: Atlassian moved Jira from perpetual licenses to cloud-first SaaS, growing ARR faster than legacy on-prem revenue ever could.',
    },
    {
      type: 'Vision Pivot', color: '#ef4444', icon: '🔭', rarity: 'Last resort',
      definition: 'Complete directional change. Market, product, AND business model change. Usually only justified if you have a strong team and evidence of a massive opportunity.',
      example: 'Twitter started as Odeo, a podcast platform. When Apple killed podcasting with iTunes, the team pivoted to status updates. Nothing from the original product survived.',
      bIndicator: 'Your market has disappeared, or you\'ve discovered a fundamentally bigger opportunity while building the current product.',
      bExample: 'B2B context: Rare in enterprise. Usually triggered by a market event (COVID, AI wave, regulatory change) that makes the current product irrelevant.',
    },
  ]
  const t = types[active]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The 5 Types of Pivot — and How to Execute Each</div>
      <div className="flex gap-1 flex-wrap mb-5">
        {types.map((tp, i) => (
          <button key={tp.type} onClick={() => setActive(i)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold transition-all duration-200"
            style={{
              background: active === i ? tp.color : 'var(--color-surface)',
              borderColor: active === i ? tp.color : 'var(--color-border)',
              color: active === i ? '#fff' : 'rgb(var(--text-primary) / 0.6)',
            }}>
            <span>{tp.icon}</span>
            <span className="hidden sm:block">{tp.type.split(' ')[0]}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="rounded-xl border p-5 space-y-3" style={{ background: 'var(--color-surface)', borderColor: `${t.color}30` }}>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-2xl">{t.icon}</span>
            <div>
              <div className="font-sans font-bold text-base text-primary">{t.type}</div>
              <div className="font-mono text-xs" style={{ color: t.color }}>Rarity: {t.rarity}</div>
            </div>
          </div>
          <p className="font-body text-sm leading-6 text-muted">{t.definition}</p>
          <div className="rounded-lg p-3" style={{ background: `${t.color}08`, border: `1px solid ${t.color}20` }}>
            <div className="font-mono text-xs font-bold mb-1" style={{ color: t.color }}>Famous example</div>
            <p className="font-body text-xs leading-5 text-muted">{t.example}</p>
          </div>
          <div className="rounded-lg p-3 border border-border" style={{ background: 'var(--color-surface-2)' }}>
            <div className="font-mono text-xs font-bold mb-1 text-muted">Signal to watch for</div>
            <p className="font-body text-xs leading-5 text-muted">{t.bIndicator}</p>
          </div>
          <div className="rounded-lg p-3 border border-border" style={{ background: 'var(--color-surface-2)' }}>
            <div className="font-mono text-xs font-bold mb-1 text-muted">B2B enterprise example</div>
            <p className="font-body text-xs leading-5 text-muted">{t.bExample}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Teaching 11: Iteration vs Pivot ─────────────────────────────────────────────
function IterationVsPivot() {
  const comparisons = [
    { dim: 'Scale of change', iter: 'Feature-level (10–20% of the product)', pivot: 'Strategic-level (30–100% of direction)' },
    { dim: 'Timeline', iter: '1–4 week sprints', pivot: '3–6 month transition' },
    { dim: 'Data needed', iter: 'A/B test results, NPS, session data', pivot: 'Customer discovery interviews + cohort analysis' },
    { dim: 'Team disruption', iter: 'Low — engineers already have context', pivot: 'High — may require new hires, new market knowledge' },
    { dim: 'Right time to use', iter: 'Product-market fit found, optimizing', pivot: 'PMF not found after 12+ months of effort' },
    { dim: 'Risk level', iter: 'Low — reversible', pivot: 'High — burning runway and credibility' },
    { dim: 'Famous example', iter: 'Spotify: Discover Weekly, podcast tab, social features', pivot: 'Slack: from Glitch (game) to workplace messaging' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border overflow-hidden" style={{ background: 'var(--color-surface-2)' }}>
      <div className="p-5 border-b border-border">
        <div className="section-label">Iteration vs Pivot — Know the Difference</div>
        <p className="font-body text-xs text-muted leading-5">Confusing these two is one of the most common founder mistakes. Iterating when you should pivot wastes months. Pivoting when you should iterate destroys momentum.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border" style={{ background: 'var(--color-surface-3)' }}>
              <th className="text-left p-3 font-mono text-xs text-muted w-36">Dimension</th>
              <th className="p-3 font-mono text-xs font-bold text-center" style={{ color: '#10A37F' }}>🔄 Iteration</th>
              <th className="p-3 font-mono text-xs font-bold text-center" style={{ color: '#ef4444' }}>🔭 Pivot</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((c, i) => (
              <motion.tr key={c.dim} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="border-b border-border" style={{ background: i % 2 === 0 ? 'var(--color-surface)' : 'transparent' }}>
                <td className="p-3 font-mono text-xs text-muted">{c.dim}</td>
                <td className="p-3 font-body text-xs leading-4 text-muted text-center">{c.iter}</td>
                <td className="p-3 font-body text-xs leading-4 text-muted text-center">{c.pivot}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

// ─── Teaching 11: Full Section ─────────────────────────────────────────────────────
function TeachingSection11() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }))
  const checklistItems = [
    { id: 'time', label: 'Did you give your current strategy 6+ months before deciding the market isn\'t responding?' },
    { id: 'interviews', label: 'Have you done 30+ customer interviews in the past quarter — focused on problems, not features?' },
    { id: 'data', label: 'Is your pivot hypothesis backed by data (cohort analysis, churn reasons, win/loss notes) not a hunch?' },
    { id: 'team', label: 'Have you aligned the full team on what\'s changing, why, and what success looks like post-pivot?' },
    { id: 'metrics', label: 'Have you defined new leading indicators you\'ll track weekly to know if the pivot is working?' },
  ]
  const allChecked = checklistItems.every((c) => checked[c.id])

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div className="rounded-2xl p-8 mb-8"
        style={{ background: 'linear-gradient(135deg, rgba(16,163,127,0.06) 0%, rgba(217,119,6,0.04) 100%)', border: '1px solid rgba(16,163,127,0.2)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#10A37F', boxShadow: '0 0 16px rgba(16,163,127,0.35)' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#10A37F' }}>Teaching 11</div>
            <h2 className="font-sans font-black text-2xl text-primary leading-tight">Pivots & Iteration</h2>
          </div>
        </div>
        <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          No startup's journey is a straight line. The difference between companies that thrive — Salesforce, HubSpot, Atlassian — and those that fail
          is often <strong className="text-primary">how they approach pivots and iteration:</strong> making bold, data-driven changes when necessary,
          and continually refining through rapid learning.
        </p>
      </div>

      <IterationVsPivot />
      <PivotDecisionTree />
      <PivotTypes />

      <div className="mb-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
        <div className="section-label">Lessons from the Field</div>
        <div className="space-y-4">
          {[
            { icon: <RefreshCw size={16} style={{ color: '#10A37F' }} />, color: '#10A37F', title: 'Iteration is constant — pivots are rare', body: "Atlassian ships product changes weekly. HubSpot has shipped 200+ features in a year. But HubSpot's actual strategic pivots (from blogging tool to full CRM suite) happened twice in 15 years. Iteration is your default mode. Pivot is your emergency protocol." },
            { icon: <Brain size={16} style={{ color: '#D97706' }} />, color: '#D97706', title: 'Slack proves: pivots based on insight, not desperation', body: "Slack's pivot from gaming to workplace messaging wasn't driven by panic — it was driven by a specific observation: their internal messaging tool was the thing their game-company team loved most. The insight preceded the pivot. If your pivot hypothesis is 'something has to change,' that's not insight. That's desperation." },
            { icon: <Shield size={16} style={{ color: '#7C3AED' }} />, color: '#7C3AED', title: 'Validated learning, not gut feeling', body: "Salesforce's expansion from CRM to Platform (Force.com) to Cloud (Heroku, Tableau acquisitions) wasn't a series of pivots — it was a compound strategy built on validated customer insight. Every expansion followed the evidence: customers were asking for more. Your pivot playbook should follow the same discipline." },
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
        <h3 className="font-sans font-bold text-xl text-primary mb-2">Pivot Readiness Checklist</h3>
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
              <div className="text-2xl mb-1">🎯</div>
              <div className="font-sans font-bold text-sm text-primary mb-1">Your pivot is data-driven and team-aligned.</div>
              <div className="font-mono text-xs text-muted">Execute decisively. Set a 90-day review cadence to measure the new hypothesis against your leading indicators.</div>
            </motion.div>
          )}
          {!allChecked && Object.keys(checked).length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl p-3 border border-border text-center" style={{ background: 'var(--color-surface-3)' }}>
              <div className="font-mono text-xs text-muted">
                {checklistItems.filter((c) => !checked[c.id]).length} unresolved — pivoting without these in place is the leading cause of "pivot fatigue." Your team deserves clarity before the shift.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, rgba(16,163,127,0.06), rgba(16,163,127,0.02))', border: '1px solid rgba(16,163,127,0.2)' }}>
        <div className="section-label">Key Takeaways</div>
        <ul className="space-y-3">
          {[
            "Iteration keeps you competitive; pivots keep you alive when the market changes.",
            "Successful pivots are based on validated learning — not desperation, not trends.",
            "In B2B, start with solution and usage pivots before considering a full vision reset.",
            "Communicate and execute decisively — alignment and speed are critical in turbulent times.",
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

// ─── Main Chapter 11 Reader ───────────────────────────────────────────────────────
export default function Chapter11Reader({ onClose, onNavigate }) {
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
        <motion.div className="h-full" style={{ width: `${scrollProgress * 100}%`, background: '#10A37F' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch11-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#10A37F' }}>Chapter 11</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">AI-Powered Startups</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted hidden md:block">22 min read</span>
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
            <div className="section-label">AI-Powered Startups</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Building the Future<br />with Intelligence
            </h1>
            <p className="font-body text-xl leading-8 mb-10" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              OpenAI, Anthropic, and Jasper show that the AI revolution isn't one company's story —
              it's a layered ecosystem where safety, distribution, and accessibility each build their own moat.
            </p>
            <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl border border-border" style={{ background: 'var(--color-surface-2)' }}>
              <AnimatedStat end={2} suffix="B+ ARR" prefix="$" label="OpenAI (2024)" color="#10A37F" />
              <AnimatedStat end={5} suffix="B+ raised" prefix="$" label="Anthropic funding" color="#D97706" />
              <AnimatedStat end={125} suffix="M ARR" prefix="$" label="Jasper on GPT-3" color="#7C3AED" />
            </div>
          </motion.div>

          <div className="border-t border-border mb-16" />

          {/* ── AI LAYERS ─────────────────────────────── */}
          <AIPlatformLayers />
          <AICapabilitiesTimeline />

          <div className="border-t border-border my-16" />

          {/* ── OPENAI ────────────────────────────────── */}
          <CompanyHeader emoji="🤖" name="OpenAI" year="San Francisco · 2015"
            tagline="Started as a nonprofit to benefit humanity. Became the most valuable AI company on earth." color="#10A37F" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2015, Elon Musk, Sam Altman, Greg Brockman, and Ilya Sutskever gathered with a single audacious goal:
            ensure AI would benefit humanity. OpenAI launched as a nonprofit — but its ambitions quickly outgrew the lab.
          </p>

          <PullQuote quote="We wanted to build AI that was safe, useful, and accessible to everyone—not just big tech. But the only way to steer the future was to build it ourselves."
            author="Sam Altman, OpenAI CEO" color="#10A37F" />

          <AIRevenueMap />

          <TranslatorNote color="#10A37F"
            note="At Microsoft, I watched the OpenAI partnership from the enterprise side. The $10B investment wasn't just a bet on large language models — it was a bet that the API economy would define the next decade of software, much like Azure defined the 2010s. What's underappreciated: OpenAI's capped-profit structure (investors can earn max 100× their investment, then all returns go to the nonprofit) is the most creative corporate structure in tech history. It's simultaneously an investor incentive, a talent retention tool (employees believe the mission is real), and a regulatory shield. Whether it holds as the stakes get larger is the defining governance question of this decade." />

          <div className="border-t border-border my-16" />

          {/* ── ANTHROPIC ─────────────────────────────── */}
          <CompanyHeader emoji="🛡️" name="Anthropic" year="San Francisco · 2021"
            tagline="The safety-first alternative. Built Constitutional AI and made 'trustworthy' a brand strategy." color="#D97706" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            Founded by former OpenAI researchers, Anthropic took a different approach: building AI systems that were
            not just powerful, but inherently safe. Dario Amodei believed that as AI grew more capable,
            alignment — making sure AI does what humans want — would be the defining challenge.
          </p>

          <PullQuote quote="We're not just building smarter AI—we're building more trustworthy AI. That's what will unlock the next wave of applications."
            author="Dario Amodei, Anthropic CEO" color="#D97706" />

          <ConstitutionalAI />

          <TranslatorNote color="#D97706"
            note="Anthropic's Constitutional AI is the most important AI safety research of the past five years — not because it solved alignment, but because it made alignment commercially viable. Previous approaches to AI safety required enormous human labeling effort, which made safe AI more expensive and slower to improve. Constitutional AI is self-improving safety: the model trains on its own ethical corrections. From a product strategy perspective, Anthropic's 'safety as a feature' positioning is masterful. Enterprise buyers (banks, hospitals, governments) are legally liable for what their AI does. 'Trust' isn't a soft value — it's a compliance requirement. Anthropic priced that compliance premium correctly." />

          <div className="border-t border-border my-16" />

          {/* ── JASPER ────────────────────────────────── */}
          <CompanyHeader emoji="✍️" name="Jasper" year="Austin · 2021"
            tagline="Built $125M ARR on top of OpenAI's API. Proved distribution > model quality at the app layer." color="#7C3AED" />

          <p className="font-body text-base leading-8 mb-6" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
            In 2021, Dave Rogenmoser and his co-founders saw a new opportunity: businesses drowning in content needs
            could use AI to write faster and better. They built Jasper on top of GPT — not to compete with OpenAI,
            but to build the UX and community layer that OpenAI couldn't.
          </p>

          <PullQuote quote="We wanted to democratize creativity. AI isn't here to replace writers, but to make them superhuman."
            author="Dave Rogenmoser, Jasper CEO" color="#7C3AED" />

          <JasperTemplateEngine />

          <TranslatorNote color="#7C3AED"
            note="Jasper's story is the defining case study for 'building on an API platform' — both why it works and why it's fragile. In two years, Jasper built $125M ARR by wrapping GPT-3 with a better UX and 128 templates. Then OpenAI launched ChatGPT, which offered most of the same functionality for free or $20/month. Jasper's valuation dropped from $1.5B to uncertain. The lesson isn't that Jasper failed — it's that platform risk is real. If you build on someone else's model, your moat must be distribution, community, and vertical depth — not prompt engineering. Jasper is now rebuilding toward enterprise, which is the right move. Enterprises won't let employees use ChatGPT directly — they need compliance, audit logs, and SSO." />

          <div className="border-t border-border my-16" />

          {/* ── BEHIND THE CURTAIN ────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-label">Behind the Curtain</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-6">The Pivots Nobody Talks About</h2>
            <div className="space-y-4">
              {[
                { emoji: '🤖', company: 'OpenAI', color: '#10A37F', pivot: 'Nearly open-sourced GPT-3',
                  detail: 'OpenAI considered releasing GPT-3 as open source before internal safety analysis concluded that unrestricted access to a 175B parameter model posed misuse risks that couldn\'t be mitigated by documentation alone. The API model was the compromise: capability with guardrails.' },
                { emoji: '🛡️', company: 'Anthropic', color: '#D97706', pivot: 'Almost went robotics-first',
                  detail: 'Early Anthropic discussions included a significant focus on robotics and embodied AI as the highest-stakes alignment problem. The team pivoted to language models after concluding that LLM capabilities were advancing faster, the commercial path was clearer, and the alignment lessons would transfer to robotics anyway.' },
                { emoji: '✍️', company: 'Jasper', color: '#7C3AED', pivot: 'Started as generic copywriting',
                  detail: 'Jasper\'s original product was a generic AI writing tool with no vertical focus. The pivot to marketing and e-commerce came from usage data: 70%+ of early users were marketing professionals. The template library followed user behavior, not product vision.' },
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

          {/* ── TEACHING 11 ───────────────────────────── */}
          <TeachingSection11 />

          <div className="border-t border-border my-16" />

          {/* ── FINAL TAKEAWAY ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl p-8 mb-12" style={{ background: 'rgba(16,163,127,0.05)', border: '1px solid rgba(16,163,127,0.2)' }}>
            <div className="section-label">The Takeaway</div>
            <PullQuote quote="AI is the most powerful tool we've ever created. The question is: what will we build with it?"
              author="Sam Altman, OpenAI" color="#10A37F" />
            <p className="font-body text-base leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.7)' }}>
              The AI revolution is just beginning. The startups that win will be those that harness intelligence
              with intention — empowering users, safeguarding society, and building the future not just for us, but with us.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: '🧱', color: '#10A37F', title: 'Layer determines moat', body: "OpenAI (Layer 2) has compute and talent moat. Jasper (Layer 4) has distribution moat. Where you build determines what you protect. There's no wrong layer — only wrong moat strategies." },
                { icon: '⚖️', color: '#D97706', title: 'Safety is a product feature', body: "Anthropic didn't build safety because it was the right thing to do. They built it because enterprises can't deploy AI they can't explain. Constitutional AI is a feature. Trust is the SKU." },
                { icon: '🌱', color: '#7C3AED', title: 'Community > prompts', body: "Jasper's Facebook group community, weekly webinars, and user-driven template library are more defensible than any prompt optimization. The community knows how to work with AI. That knowledge compounds." },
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
              <div className="font-mono text-xs text-muted mb-1">Up Next — Final Chapter</div>
              {onNavigate ? (
                <button onClick={onNavigate} className="font-sans font-bold text-sm text-blue hover:underline transition-all">
                  Chapter 12: Exit Strategies →
                </button>
              ) : (
                <div className="font-sans font-bold text-sm text-primary">Chapter 12: Exit Strategies</div>
              )}
              <div className="font-body text-xs text-muted mt-0.5">Instagram, WhatsApp &amp; GitHub — coming soon</div>
            </div>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
