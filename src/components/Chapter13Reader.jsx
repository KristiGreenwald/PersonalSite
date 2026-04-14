import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { X, Zap, Quote, ArrowLeft, CheckCircle2, Circle, BookOpen, Layers, Target, Users, RefreshCw, TrendingUp } from 'lucide-react'

// ─── Shared helpers ───────────────────────────────────────────────────────────────
function PullQuote({ quote, author, color = '#CCFF00' }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative my-10 pl-6">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: color }} />
      <Quote size={20} className="mb-3 opacity-60" style={{ color }} />
      <p className="font-sans font-bold text-xl md:text-2xl leading-snug mb-3" style={{ color: 'rgb(var(--text-primary))' }}>"{quote}"</p>
      {author && <p className="font-mono text-xs text-muted">— {author}</p>}
    </motion.div>
  )
}

function TranslatorNote({ note, color = '#CCFF00' }) {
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

// ─── MBA Complete card (after Melanie Perkins quote) ────────────────────────────
 function MBAComplete({ onClose }) {
  const chapters13 = ['Subscription', 'Marketplace', 'Freemium', 'API-First', 'On-Demand', 'Hardware', 'Second-Mover', 'Vertical Integration', 'Open Source', 'Decentralization', 'AI-Powered', 'Cautionary Tales', 'Your Playbook']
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
          Thirteen chapters. Thirteen business models. Sixty iconic companies. Hundreds of real decisions, pivots, and lessons.
          You now have the mental models that power the most successful startups in the world.
        </p>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mb-8">
          {chapters13.map((ch, i) => (
            <motion.div key={ch} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="rounded-lg border p-2 text-center" style={{ borderColor: 'rgba(204,255,0,0.2)', background: 'rgba(204,255,0,0.04)' }}>
              <div className="font-mono text-muted mb-0.5" style={{ fontSize: '10px' }}>Ch. {String(i + 1).padStart(2, '0')}</div>
              <div className="font-sans font-bold text-primary leading-tight" style={{ fontSize: '11px' }}>{ch}</div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={onClose} className="btn-blue px-6 py-3 text-sm">Back to All Chapters</button>
          <a href="https://www.linkedin.com/in/krisgreenwald" target="_blank" rel="noopener noreferrer"
            className="btn-ghost px-6 py-3 text-sm">Share on LinkedIn →</a>
        </div>
      </div>
    </motion.div>
  )
}

// ─── 5-Step Playbook Builder ──────────────────────────────────────────────────────────
function PlaybookBuilder() {
  const [activeStep, setActiveStep] = useState(0)
  const steps = [
    {
      num: 1, icon: <Target size={18} />, color: '#3B82F6', title: 'Know Your Customer, Obsess Over Their Problem',
      principle: 'Before you choose a model, get out of the building. Talk to customers. Watch them struggle. Ask "why" until you reach the root of their frustration.',
      examples: [
        { co: 'Peloton', insight: 'Solved for convenience + motivation in fitness — home workout, but with live community.' },
        { co: 'Coinbase', insight: 'Removed friction from buying crypto — built the bank experience, not the anarchist experience.' },
        { co: 'DoorDash', insight: 'Started by interviewing restaurant owners, not users. Discovered the supply pain first.' },
      ],
      action: 'This week: Do 5 customer interviews. Ask what they tried before your product. Ask what they wish existed. Listen more than you talk.',
    },
    {
      num: 2, icon: <Layers size={18} />, color: '#8B5CF6', title: 'Pick (and Combine) Your Models',
      principle: 'The right model depends on your product, your market, and your strengths. Start simple — layer complexity as you learn what customers value most.',
      examples: [
        { co: 'Peloton', insight: 'Hardware sales + subscription. The bike is the Trojan horse; the content is the business.' },
        { co: 'Shopify', insight: 'SaaS + marketplace for apps and themes. Ecosystem revenues now exceed core subscription.' },
        { co: 'OpenAI', insight: 'API + enterprise licensing + consumer subscription. Three revenue streams from one model base.' },
      ],
      action: 'Map your two strongest model fits. For each: what\'s the gross margin? What\'s the natural growth motion? Which one compounds?',
    },
    {
      num: 3, icon: <TrendingUp size={18} />, color: '#10B981', title: 'Build for Scale, Not Just Survival',
      principle: 'The best models scale with usage, not with headcount. Build for compounding — automation, network effects, and user evangelists.',
      examples: [
        { co: 'Stripe + Twilio', insight: 'Per-transaction pricing: revenue scales automatically with customer success. No sales for 90% of growth.' },
        { co: 'Etsy + OpenSea', insight: 'Take rate on every sale. More sellers attract more buyers attract more sellers. Self-reinforcing.' },
        { co: 'Jasper + Canva', insight: 'Free users share outputs. Every export is marketing. Every template is a hook for the next user.' },
      ],
      action: 'Ask: If we 10× our users tomorrow, does revenue grow 10×? Does support cost grow 10×? Fix the second before you scale the first.',
    },
    {
      num: 4, icon: <Users size={18} />, color: '#D97706', title: 'Obsess Over Trust and Community',
      principle: 'Trust is your most valuable currency. The startups that last turn users into partners, contributors, and champions — not just customers.',
      examples: [
        { co: 'Airbnb', insight: 'Invested in safety guarantees and verified reviews. Built trust into the product before the problem became a crisis.' },
        { co: 'GitLab', insight: 'Made the entire 2,000-page handbook public. Radical transparency as a recruiting and trust weapon.' },
        { co: 'Helium', insight: 'Handed governance to token holders. Gave up control to gain community commitment.' },
      ],
      action: 'Community audit: Where do your best customers congregate? Are you present there? Do you know the top 10 by name? You should.',
    },
    {
      num: 5, icon: <RefreshCw size={18} />, color: '#ef4444', title: 'Embrace Change — And Stay Scrappy',
      principle: 'Markets shift. What worked for Dropbox in 2010 may not work for the next cloud startup. The only constant is change.',
      examples: [
        { co: 'Stripe', insight: 'Started with 7 lines of API code. Now offers banking, fraud prevention, tax compliance, and business incorporation.' },
        { co: 'Warby Parker', insight: 'Launched online-only. Built a national retail footprint as customers demanded physical try-on.' },
        { co: 'MongoDB', insight: 'Support contracts → open core → cloud-first SaaS. Three different business models, same product DNA.' },
      ],
      action: 'Set a "what if we\'re wrong" meeting quarterly. What would change your model? What\'s the biggest assumption in your plan right now?',
    },
  ]
  const step = steps[activeStep]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">The 5-Step Playbook</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-5">Build Your Startup Strategy</h3>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {steps.map((s, i) => (
          <button key={s.num} onClick={() => setActiveStep(i)}
            className="flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border font-mono text-xs font-bold transition-all duration-200"
            style={{ background: activeStep === i ? s.color : 'var(--color-surface)', borderColor: activeStep === i ? s.color : 'var(--color-border)', color: activeStep === i ? '#fff' : 'rgb(var(--text-primary) / 0.55)' }}>
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: activeStep === i ? 'rgba(255,255,255,0.25)' : `${s.color}20`, color: activeStep === i ? '#fff' : s.color }}>
              {s.num}
            </div>
            <span className="hidden md:block">{s.title.split(' ')[0]}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={activeStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <div className="rounded-xl border p-5 mb-4" style={{ background: 'var(--color-surface)', borderColor: `${step.color}30` }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${step.color}15`, border: `1px solid ${step.color}30`, color: step.color }}>
                {step.icon}
              </div>
              <div>
                <div className="font-mono text-xs text-muted mb-0.5">Step {step.num} of 5</div>
                <div className="font-sans font-bold text-base text-primary leading-tight">{step.title}</div>
              </div>
            </div>
            <p className="font-body text-sm leading-6 text-muted mb-4">{step.principle}</p>
            <div className="space-y-2 mb-4">
              {step.examples.map((e) => (
                <div key={e.co} className="flex gap-2 items-start rounded-lg p-2.5 border border-border" style={{ background: 'var(--color-surface-2)' }}>
                  <span className="font-mono text-xs font-bold flex-shrink-0" style={{ color: step.color }}>{e.co}:</span>
                  <span className="font-body text-xs text-muted leading-4">{e.insight}</span>
                </div>
              ))}
            </div>
            <div className="rounded-xl px-4 py-3 border" style={{ background: `${step.color}06`, borderColor: `${step.color}25` }}>
              <div className="font-mono text-xs font-bold mb-1" style={{ color: step.color }}>Action this week</div>
              <p className="font-body text-xs leading-5 text-muted">{step.action}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <button onClick={() => setActiveStep(Math.max(0, activeStep - 1))} disabled={activeStep === 0}
              className="font-mono text-xs text-muted hover:text-primary disabled:opacity-30 transition-colors">← Previous</button>
            <button onClick={() => setActiveStep(Math.min(4, activeStep + 1))} disabled={activeStep === 4}
              className="font-mono text-xs text-muted hover:text-primary disabled:opacity-30 transition-colors">Next Step →</button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

// ─── All Chapters Reference ───────────────────────────────────────────────────────
function AllChaptersMap() {
  const [hovered, setHovered] = useState(null)
  const chapters = [
    { num: 1, title: 'Subscription Revolution', color: '#3B82F6', emoji: '🔄', moat: 'Recurring revenue + switching cost', companies: 'Salesforce, Spotify, Dollar Shave Club', key: 'MRR compounds. Churn kills. Build the habit before you build the feature.' },
    { num: 2, title: 'Marketplace Model', color: '#8B5CF6', emoji: '🤝', moat: 'Network effects (supply × demand)', companies: 'Airbnb, Etsy, OpenTable', key: 'Solve the cold start problem first. One side must come before the other.' },
    { num: 3, title: 'Freemium & Viral Growth', color: '#06B6D4', emoji: '🎁', moat: 'Product virality + conversion funnel', companies: 'Dropbox, Slack, Zoom', key: 'Free must be genuinely useful. The upgrade must be obviously worth it.' },
    { num: 4, title: 'API-First', color: '#F59E0B', emoji: '⚡', moat: 'Developer distribution + switching cost', companies: 'Stripe, Twilio, Plaid', key: '7 lines of code. Win the developer first. Enterprises follow.' },
    { num: 5, title: 'On-Demand Everything', color: '#EF4444', emoji: '⏱️', moat: 'Speed + supply density + brand trust', companies: 'Uber, DoorDash, Instacart', key: 'Unit economics must work at city level before national. Density is everything.' },
    { num: 6, title: 'Hardware + Services', color: '#10B981', emoji: '📦', moat: 'Hardware lock-in + content library', companies: 'Peloton, Nest, Apple', key: 'Hardware is the Trojan horse. The subscription is the real business.' },
    { num: 7, title: 'Second-Mover Advantage', color: '#F97316', emoji: '🥈', moat: 'Brand differentiation + segment focus', companies: 'Lyft, Bing, Bumble', key: 'Being first is overrated. Being better-for-a-specific-customer wins.' },
    { num: 8, title: 'Vertical Integration', color: '#E31937', emoji: '🏗️', moat: 'Full stack control + margin capture', companies: 'Tesla, Amazon, Warby Parker', key: 'Own the layers that define your customer experience. Outsource the rest.' },
    { num: 9, title: 'Open Source Monetization', color: '#00ED64', emoji: '🌿', moat: 'Community trust + enterprise features', companies: 'MongoDB, GitLab, Elastic', key: 'Give the software. Sell the support, the cloud, the enterprise tier.' },
    { num: 10, title: 'Decentralization', color: '#34D058', emoji: '🕸️', moat: 'Protocol ownership + token incentives', companies: 'Coinbase, Helium, OpenSea', key: 'Incentive design IS the product. Users who own the network grow it.' },
    { num: 11, title: 'AI-Powered Startups', color: '#10A37F', emoji: '🤖', moat: 'Model quality + distribution + safety', companies: 'OpenAI, Anthropic, Jasper', key: 'Your layer in the stack determines your moat. Community > prompts.' },
    { num: 12, title: 'When the Model Breaks', color: '#888', emoji: '⚠️', moat: 'Discipline to pause before scaling', companies: 'Fab, MoviePass, Jawbone, Webvan', key: 'Negative unit economics don\'t fix themselves at scale. They get worse.' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">All 12 Chapters — The Full Model Map</div>
      <p className="font-body text-xs text-muted mb-5 leading-5">
        Hover / tap any chapter to see the moat, the companies, and the single most important lesson.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {chapters.map((ch) => (
          <motion.button key={ch.num} onHoverStart={() => setHovered(ch.num)} onHoverEnd={() => setHovered(null)}
            onClick={() => setHovered(hovered === ch.num ? null : ch.num)}
            className="rounded-xl border p-3 text-left transition-all duration-200"
            style={{
              background: hovered === ch.num ? `${ch.color}10` : 'var(--color-surface)',
              borderColor: hovered === ch.num ? `${ch.color}40` : 'var(--color-border)',
            }}>
            <div className="text-xl mb-1.5">{ch.emoji}</div>
            <div className="font-mono text-muted mb-0.5" style={{ fontSize: '10px' }}>Ch. {String(ch.num).padStart(2, '0')}</div>
            <div className="font-sans font-bold text-primary leading-tight" style={{ fontSize: '12px' }}>{ch.title}</div>
            <AnimatePresence>
              {hovered === ch.num && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-2 pt-2 border-t" style={{ borderColor: `${ch.color}25` }}>
                  <div className="font-mono text-muted mb-1" style={{ fontSize: '9px', color: ch.color }}>Key moat: {ch.moat}</div>
                  <p className="font-body leading-3" style={{ fontSize: '10px', color: 'rgb(var(--text-primary) / 0.6)' }}>{ch.key}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

// ─── 12-Teaching Self-Assessment ─────────────────────────────────────────────────
function TeachingSelfAssessment() {
  const [scores, setScores] = useState({})
  const teachings = [
    { num: 1, title: 'Business Models', color: '#3B82F6', q: 'Can you explain your business model in one sentence, including how revenue scales with users?' },
    { num: 2, title: 'Market Sizing', color: '#8B5CF6', q: 'Have you calculated TAM/SAM/SOM with defensible assumptions — not top-down guesses?' },
    { num: 3, title: 'Go-To-Market & Growth', color: '#06B6D4', q: 'Do you have a repeatable, measurable acquisition channel that doesn\'t depend on founder hustle?' },
    { num: 4, title: 'Monetization & Pricing', color: '#F59E0B', q: 'Have you tested at least 3 pricing structures with real customers (not surveys)?' },
    { num: 5, title: 'Product & UX', color: '#EF4444', q: 'Do you have a clear activation metric — the action that predicts long-term retention?' },
    { num: 6, title: 'Scaling & Operations', color: '#10B981', q: 'Is your onboarding documented and runnable without you? Can a new hire run it in week 1?' },
    { num: 7, title: 'Fundraising & Finance', color: '#F97316', q: 'Do you know your runway, your monthly burn, and the specific milestone your next raise is tied to?' },
    { num: 8, title: 'Legal & Regulatory', color: '#E31937', q: 'Have you completed IP assignments, formed the entity correctly, and mapped your regulatory exposure?' },
    { num: 9, title: 'Leadership & Culture', color: '#00ED64', q: 'Can you articulate your culture in 3 principles that actually change how decisions are made?' },
    { num: 10, title: 'Data & Metrics', color: '#34D058', q: 'Do you have one North Star Metric that the whole company tracks weekly — and can explain why?' },
    { num: 11, title: 'Pivots & Iteration', color: '#10A37F', q: 'Do you have a defined signal (metric threshold) that would trigger a strategic pivot conversation?' },
    { num: 12, title: 'Exit Strategies', color: '#4ADE80', q: 'Do you know which exit path fits your investors\' timeline — and have you aligned with them on it?' },
  ]

  const setScore = (num, val) => setScores((p) => ({ ...p, [num]: val }))
  const answered = Object.keys(scores).length
  const avgScore = answered > 0 ? Object.values(scores).reduce((a, b) => a + b, 0) / answered : 0
  const totalAnswered = teachings.length
  const totalDone = Object.keys(scores).length

  const grade = avgScore >= 4 ? { label: '🟢 Founder-Ready', color: '#22c55e', note: 'Your fundamentals are strong. The gaps that remain are operational, not strategic. Focus on execution.' }
    : avgScore >= 3 ? { label: '🟡 Strong Foundation', color: '#eab308', note: 'You have the mindset. A few domains need deeper work before you scale. Prioritize the lowest scores.' }
    : avgScore >= 2 ? { label: '🟠 Building Blocks in Progress', color: '#f97316', note: 'You have the curiosity — now build the rigor. Pick the 3 lowest scores and spend a month on each.' }
    : { label: '🔴 Early Stage — Great Time to Learn', color: '#ef4444', note: 'You\'re at the beginning, which means you have the most to gain from focused learning. This isn\'t a verdict — it\'s a starting point.' }

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
      <div className="section-label">Startup MBA Self-Assessment</div>
      <h3 className="font-sans font-bold text-xl text-primary mb-2">How Ready Are You?</h3>
      <p className="font-body text-xs text-muted mb-6 leading-5">
        Rate yourself 1–5 on each dimension. 1 = haven't started, 5 = genuinely strong. Be honest — the point isn't a score, it's clarity.
      </p>

      {totalDone > 0 && (
        <div className="flex items-center gap-3 mb-5 p-3 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-muted">Progress</span>
              <span className="font-mono text-xs font-bold" style={{ color: '#4ADE80' }}>{totalDone}/{totalAnswered} answered</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
              <motion.div className="h-full rounded-full" style={{ background: '#CCFF00' }}
                animate={{ width: `${(totalDone / totalAnswered) * 100}%` }} />
            </div>
          </div>
          {totalDone >= 6 && (
            <div className="text-center flex-shrink-0">
              <div className="font-mono text-xs text-muted">Avg score</div>
              <div className="font-sans font-black text-2xl" style={{ color: grade.color }}>{avgScore.toFixed(1)}</div>
            </div>
          )}
        </div>
      )}

      <div className="space-y-3 mb-6">
        {teachings.map((t, i) => (
          <motion.div key={t.num} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.04 }}
            className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
            <div className="flex items-start gap-3 mb-3">
              <div className="font-mono text-xs font-bold flex-shrink-0 mt-0.5" style={{ color: t.color }}>T{String(t.num).padStart(2, '0')}</div>
              <div>
                <div className="font-sans font-bold text-sm text-primary">{t.title}</div>
                <p className="font-body text-xs leading-4 text-muted mt-0.5">{t.q}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((v) => (
                <button key={v} onClick={() => setScore(t.num, v)}
                  className="flex-1 py-1.5 rounded-lg font-mono text-xs font-bold border transition-all"
                  style={{
                    background: scores[t.num] === v ? t.color : 'var(--color-surface-2)',
                    borderColor: scores[t.num] === v ? t.color : 'var(--color-border)',
                    color: scores[t.num] === v ? '#fff' : 'rgb(var(--text-primary) / 0.4)',
                  }}>
                  {v}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {totalDone >= 8 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-xl border p-5" style={{ borderColor: `${grade.color}35`, background: `${grade.color}08` }}>
            <div className="font-sans font-bold text-base mb-2" style={{ color: grade.color }}>{grade.label}</div>
            <p className="font-body text-sm leading-6 text-muted mb-3">{grade.note}</p>
            {Object.keys(scores).length >= 12 && (
              <div>
                <div className="font-mono text-xs text-muted mb-2">Your lowest scores — start here:</div>
                <div className="flex flex-wrap gap-2">
                  {teachings.filter((t) => scores[t.num] && scores[t.num] <= 2).map((t) => (
                    <span key={t.num} className="font-mono text-xs px-2 py-0.5 rounded font-bold" style={{ background: `${t.color}12`, color: t.color, border: `1px solid ${t.color}20` }}>
                      {t.title}
                    </span>
                  ))}
                  {teachings.filter((t) => scores[t.num] && scores[t.num] <= 2).length === 0 && (
                    <span className="font-mono text-xs text-muted">No scores below 3 — strong across the board.</span>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Series Grand Finale ──────────────────────────────────────────────────────────
function GrandFinale({ onClose }) {
  const stats = [
    { val: '13', label: 'Chapters complete', color: '#4ADE80' },
    { val: '60+', label: 'Iconic companies studied', color: '#10A37F' },
    { val: '25+', label: 'Interactive frameworks', color: '#3B82F6' },
    { val: '1', label: 'Playbook that\'s yours', color: '#8B5CF6' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="rounded-2xl overflow-hidden mb-8"
      style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.07) 0%, rgba(16,163,127,0.05) 33%, rgba(59,130,246,0.05) 66%, rgba(139,92,246,0.07) 100%)', border: '2px solid rgba(204,255,0,0.4)' }}>
      <div className="p-8 text-center">
        <motion.div initial={{ scale: 0, rotate: -10 }} whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="text-6xl mb-5">🚀</motion.div>
        <div className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: '#4ADE80' }}>Startup MBA — Complete</div>
        <h2 className="font-sans font-black text-4xl md:text-5xl text-primary mb-4 leading-tight">
          The next great startup<br />
          <span style={{ color: '#4ADE80' }}>isn't in these pages.</span><br />
          It's in your hands.
        </h2>
        <p className="font-body text-base leading-7 text-muted mb-8 max-w-xl mx-auto">
          You've completed the full Startup MBA — thirteen chapters, twelve teachings, and a toolkit
          drawn from the most successful companies ever built. Use these models as starting points,
          not finish lines. Blend them, break them, and make them your own.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
              <div className="font-sans font-black text-3xl mb-1" style={{ color: s.color }}>{s.val}</div>
              <div className="font-mono text-xs text-muted leading-3">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="space-y-3 text-left max-w-lg mx-auto mb-8">
          {[
            { icon: '🧠', text: 'Obsess over solving real problems for real people — not problems you imagined they have.' },
            { icon: '👥', text: 'Build for your users, not just your investors. The two are aligned when you\'re early. Diverge when you scale.' },
            { icon: '🌱', text: 'Stay humble, stay curious. Every company in this book had moments where the founders thought they understood the market. Then they learned they were wrong. Then they got better.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              <p className="font-body text-sm leading-6 text-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-border">
          <p className="font-sans font-bold text-lg text-primary mb-1">Thank you for reading.</p>
          <p className="font-body text-sm text-muted mb-6">Now, go build something only you can build.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={onClose} className="btn-blue px-6 py-3 text-sm">Back to All Chapters</button>
            <a href="https://www.linkedin.com/in/krisgreenwald" target="_blank" rel="noopener noreferrer"
              className="btn-ghost px-6 py-3 text-sm">Share on LinkedIn →</a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Chapter 13 Reader ───────────────────────────────────────────────────────
export default function Chapter13Reader({ onClose }) {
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
        <motion.div className="h-full"
          style={{ width: `${scrollProgress * 100}%`, background: 'linear-gradient(to right, #3B82F6, #8B5CF6, #10A37F, #CCFF00)' }}
          transition={{ type: 'tween', duration: 0.05 }} />
      </div>

      <div className="flex-shrink-0 border-b border-border glass-nav z-10">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={handleClose} id="ch13-reader-close"
            className="flex items-center gap-2 font-mono text-xs text-muted hover:text-primary transition-colors">
            <ArrowLeft size={14} /> All Chapters
          </button>
          <div className="text-center hidden sm:block">
            <span className="font-mono text-xs" style={{ color: '#4ADE80' }}>Chapter 13 — Bonus</span>
            <span className="font-mono text-xs text-muted mx-2">—</span>
            <span className="font-sans text-xs font-medium text-primary">Building Your Startup Playbook</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ color: '#4ADE80', background: 'rgba(204,255,0,0.08)', border: '1px solid rgba(204,255,0,0.2)' }}>Bonus Chapter</span>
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
            <div className="section-label" style={{ color: '#4ADE80' }}>Bonus Chapter · The Capstone</div>
            <h1 className="font-sans font-black text-5xl md:text-6xl text-primary leading-tight mb-6">
              Building Your<br />Startup Playbook
            </h1>
            <p className="font-body text-xl leading-8 mb-8" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Twelve chapters. Hundreds of companies. One question left:
              how do you take everything you've learned and build something that's entirely yours?
            </p>
            <div className="rounded-2xl border p-6" style={{ background: 'rgba(204,255,0,0.04)', borderColor: 'rgba(204,255,0,0.25)' }}>
              <Quote size={16} className="mb-3" style={{ color: '#4ADE80' }} />
              <p className="font-sans font-bold text-xl leading-snug text-primary mb-2">
                "Business models are not recipes — they're experiments. What works today might not work tomorrow. The trick is to keep learning, keep iterating."
              </p>
              <p className="font-mono text-xs text-muted">— Melanie Perkins, Canva CEO</p>
            </div>
          </motion.div>

          {/* ── YOU'VE FINISHED ────────────────────── */}
          <MBAComplete onClose={handleClose} />

          <div className="border-t border-border mb-12" />

          {/* ── MODEL MAP ─────────────────────────────── */}
          <AllChaptersMap />

          {/* ── PLAYBOOK BUILDER ────────────────── */}
          <PlaybookBuilder />

          <div className="border-t border-border my-16" />

          {/* ── PIVOT EXAMPLES ────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
            <div className="section-label">When to Pivot</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-4">Pivots Aren't Failures</h2>
            <p className="font-body text-base leading-7 text-muted mb-6">
              Every startup in this book faced moments of doubt and reinvention. The founders who built lasting companies weren't the ones who never pivoted — they were the ones who pivoted based on real evidence, not panic.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { co: 'Airbnb', from: 'Event housing (Obama O\'s cereal phase)', to: 'Global travel marketplace', lesson: 'The market told them where the real demand was. They listened.' },
                { co: 'Slack', from: 'Internal tool for a failed gaming studio (Glitch)', to: 'Enterprise workplace communication', lesson: 'Their failed product\'s internal tool was better than the product itself.' },
                { co: 'Plaid', from: 'Consumer banking app for budgeting', to: 'B2B financial data infrastructure (API)', lesson: 'The infrastructure they built for their own app was what the market actually needed.' },
              ].map((p, i) => (
                <motion.div key={p.co} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-border p-4" style={{ background: 'var(--color-surface)' }}>
                  <div className="font-sans font-bold text-base text-primary mb-2">{p.co}</div>
                  <div className="text-xs mb-1 text-muted font-mono line-through">{p.from}</div>
                  <div className="font-mono text-xs font-bold mb-2" style={{ color: '#4ADE80' }}>→ {p.to}</div>
                  <p className="font-body text-xs leading-4 text-muted">{p.lesson}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <TranslatorNote color="#CCFF00"
            note="The most important thing I've learned from watching startups succeed and fail — from both inside Microsoft and as a founder — is that the companies with the best initial strategy rarely win. The companies that win are the ones with the best learning loops: the fastest feedback cycles, the most honest retrospectives, and the willingness to be wrong in public. Your business model is a hypothesis. Every pricing decision is an experiment. Every market entry is a test. The founders who internalize this — who are genuinely curious about being proven wrong — outlast the ones who are certain they're right." />

          <div className="border-t border-border my-16" />

          {/* ── EPILOGUE ──────────────────────────────── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="my-8 rounded-2xl p-8" style={{ background: 'rgba(204,255,0,0.04)', border: '1px solid rgba(204,255,0,0.2)' }}>
            <div className="section-label" style={{ color: '#4ADE80' }}>Epilogue</div>
            <h2 className="font-sans font-black text-3xl text-primary mb-4">The Next Wave</h2>
            <p className="font-body text-base leading-7 text-muted mb-5">
              The world is changing faster than ever. New technologies — AI agents, quantum computing, bioengineering —
              are opening doors we can barely imagine. The next generation of founders will need to be even bolder, even more adaptable.
            </p>
            <p className="font-body text-base leading-7 text-muted">
              But the fundamentals remain: solve real problems, build with your users, and never stop learning.
              The future belongs to those who invent it.
            </p>
          </motion.div>

          <div className="border-t border-border my-16" />

          {/* ── TEACHING WRAP-UP ──────────────────────── */}
          <div className="rounded-2xl p-8 mb-10"
            style={{ background: 'linear-gradient(135deg, rgba(204,255,0,0.06) 0%, rgba(59,130,246,0.04) 100%)', border: '1px solid rgba(204,255,0,0.2)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#CCFF00', boxShadow: '0 0 16px rgba(204,255,0,0.25)' }}>
                <BookOpen size={18} className="text-black" />
              </div>
              <div>
                <div className="font-mono text-xs tracking-widest uppercase" style={{ color: '#4ADE80' }}>Teachings Wrap-Up</div>
                <h2 className="font-sans font-black text-2xl text-primary leading-tight">From Idea to Impact</h2>
              </div>
            </div>
            <p className="font-body text-sm leading-7" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
              Twelve essential teachings that mirror the journey of the world's most iconic companies. Now, assess where you stand.
            </p>
          </div>

          <TeachingSelfAssessment />

          {/* ── NEXT STEPS ────────────────────────────── */}
          <div className="mb-10 rounded-2xl border border-border p-6" style={{ background: 'var(--color-surface-2)' }}>
            <div className="section-label">Your Next Steps</div>
            <div className="space-y-4">
              {[
                { icon: '📖', color: '#3B82F6', title: 'Apply these lessons', body: 'Use this playbook as a checklist and a compass, not a map. Your journey will be unique — the frameworks give you vocabulary for the decisions you\'ll face, not a prescription for every choice.' },
                { icon: '🔁', color: '#10A37F', title: 'Keep learning', body: 'The startup world changes fast. The models in Chapter 10 didn\'t exist in 2010. The AI layer in Chapter 11 didn\'t exist in 2019. Stay curious, seek feedback, and surround yourself with people who will tell you what you need to hear — not what you want to hear.' },
                { icon: '🎯', color: '#4ADE80', title: 'Build with purpose', body: 'Whether you\'re starting, scaling, or exiting, do it with intention, integrity, and a focus on impact. The companies that last — that people are still writing about in 20 years — are the ones that genuinely made something better for someone.' },
              ].map((s, i) => (
                <motion.div key={s.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl border border-border" style={{ background: 'var(--color-surface)' }}>
                  <div className="text-2xl flex-shrink-0">{s.icon}</div>
                  <div>
                    <div className="font-sans font-bold text-sm text-primary mb-1">{s.title}</div>
                    <p className="font-body text-xs leading-5 text-muted">{s.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── GRAND FINALE ───────────────────────── */}
          <GrandFinale onClose={handleClose} />

        </article>
      </div>
    </motion.div>
  )
}
