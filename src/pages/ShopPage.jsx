import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, BookOpen, Zap, FileText, ExternalLink, Star, Tag, Lock } from 'lucide-react'
import NewsletterCTA from '../components/NewsletterCTA'

const PRODUCTS = [
  {
    id: 1,
    emoji: '📘',
    tag: 'Book',
    tagColor: '#3B82F6',
    title: 'The Startup MBA',
    subtitle: '13 Chapters · Free to Read Online',
    description:
      'The field manual I wish I had when I started. 13 chapters of real startup models, iconic stories, and interactive frameworks — drawn from Airbnb, Stripe, OpenAI, Tesla, and more.',
    price: 'Free',
    priceNote: 'Read online at no cost',
    cta: 'Read Now',
    ctaHref: '/articles',
    ctaInternal: true,
    stars: 5,
    highlights: ['13 interactive chapters', '60+ iconic companies', '12 teaching frameworks', 'Self-assessment tool'],
    badge: null,
  },
  {
    id: 2,
    emoji: '⚡',
    tag: 'Skills Pack',
    tagColor: '#A855F7',
    title: 'Claude Code Skills',
    subtitle: 'Agentic AI Development · Prompt Engineering',
    description:
      'The exact Claude Code prompting techniques, workflow patterns, and agentic task structures I use to ship production-quality code faster. Battle-tested across real projects.',
    price: '$29',
    priceNote: 'One-time purchase',
    cta: 'Coming Soon',
    ctaHref: null,
    ctaInternal: false,
    stars: null,
    highlights: ['Agentic workflow templates', 'Prompt engineering patterns', 'Multi-step task design', 'Real project examples'],
    badge: 'Coming Soon',
  },
  {
    id: 3,
    emoji: '🗂️',
    tag: 'Templates',
    tagColor: '#10B981',
    title: 'Startup Pitch Deck Templates',
    subtitle: 'Investor-Ready · Founder-Tested',
    description:
      'The slide structures that actually get funded. Seed, Series A, and Demo Day formats — each built around the frameworks in the Startup MBA and refined from real fundraising rounds.',
    price: '$49',
    priceNote: 'Full template bundle',
    cta: 'Coming Soon',
    ctaHref: null,
    ctaInternal: false,
    stars: null,
    highlights: ['Seed / Series A formats', 'Investor narrative guides', 'VC feedback frameworks', 'Editable Figma files'],
    badge: 'Coming Soon',
  },
  {
    id: 4,
    emoji: '📋',
    tag: 'Templates',
    tagColor: '#F59E0B',
    title: 'Startup Legal Templates',
    subtitle: 'Founder & Startup Law Essentials',
    description:
      'NDA, SAFE, advisor agreement, IP assignment, offer letter — the documents every early-stage founder needs, drafted by a lawyer who has been on both sides of the table.',
    price: '$39',
    priceNote: 'Full doc bundle',
    cta: 'Coming Soon',
    ctaHref: null,
    ctaInternal: false,
    stars: null,
    highlights: ['NDA & confidentiality', 'SAFE note template', 'IP assignment agreement', 'Advisor agreement'],
    badge: 'Coming Soon',
  },
  {
    id: 5,
    emoji: '🤖',
    tag: 'Toolkit',
    tagColor: '#10A37F',
    title: 'AI Product Manager Toolkit',
    subtitle: 'PRDs, Specs & AI Workflow Templates',
    description:
      'The exact PRD formats, one-pagers, and spec templates I use at Microsoft and in my own ventures — adapted for AI-first product teams who move fast without breaking trust.',
    price: '$59',
    priceNote: 'Full toolkit',
    cta: 'Coming Soon',
    ctaHref: null,
    ctaInternal: false,
    stars: null,
    highlights: ['AI-first PRD templates', 'Sprint planning docs', 'Feature spec format', 'Stakeholder one-pager'],
    badge: 'Coming Soon',
  },
  {
    id: 6,
    emoji: '🚀',
    tag: 'Course',
    tagColor: '#EF4444',
    title: 'From 0 to MVP',
    subtitle: 'Build Your First Product in 30 Days',
    description:
      'A structured 30-day sprint to take your startup idea from napkin to working MVP — complete with daily prompts, weekly milestones, and the frameworks from the Startup MBA applied in real time.',
    price: 'TBD',
    priceNote: 'Cohort-based · Join waitlist',
    cta: 'Join Waitlist',
    ctaHref: '/brief',
    ctaInternal: true,
    stars: null,
    highlights: ['30-day structured sprint', 'Daily action prompts', 'Weekly milestone reviews', 'Community cohort'],
    badge: 'Waitlist Open',
  },
]

function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false)
  const isFree = product.price === 'Free'
  const isAvailable = product.ctaHref !== null
  const isComing = product.badge === 'Coming Soon'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--color-surface)',
        borderColor: hovered ? `${product.tagColor}50` : 'var(--color-border)',
        boxShadow: hovered ? `0 8px 40px ${product.tagColor}14` : 'none',
      }}
    >
      {/* top accent line */}
      <div className="h-0.5 w-full" style={{ background: product.tagColor }} />

      {/* badge */}
      {product.badge && (
        <div
          className="absolute top-4 right-4 font-mono text-xs px-2 py-0.5 rounded-full font-bold"
          style={{
            background: `${product.tagColor}18`,
            color: product.tagColor,
            border: `1px solid ${product.tagColor}30`,
          }}
        >
          {product.badge}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* header */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: `${product.tagColor}12`, border: `1px solid ${product.tagColor}25` }}
          >
            {product.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span
                className="font-mono text-xs px-2 py-0.5 rounded font-bold"
                style={{ background: `${product.tagColor}12`, color: product.tagColor }}
              >
                {product.tag}
              </span>
              {product.stars && (
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: product.stars }).map((_, i) => (
                    <Star key={i} size={10} className="fill-current" style={{ color: '#F59E0B' }} />
                  ))}
                </div>
              )}
            </div>
            <h3 className="font-sans font-bold text-base text-primary leading-tight">{product.title}</h3>
            <p className="font-mono text-xs text-muted mt-0.5">{product.subtitle}</p>
          </div>
        </div>

        {/* description */}
        <p className="font-body text-sm leading-6 mb-5" style={{ color: 'rgb(var(--text-primary) / 0.65)' }}>
          {product.description}
        </p>

        {/* highlights */}
        <div className="grid grid-cols-2 gap-1.5 mb-6">
          {product.highlights.map((h) => (
            <div key={h} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: product.tagColor }} />
              <span className="font-mono text-xs text-muted leading-tight">{h}</span>
            </div>
          ))}
        </div>

        {/* price + CTA */}
        <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-3">
          <div>
            <div
              className="font-sans font-black text-xl leading-tight"
              style={{ color: isFree ? '#4ADE80' : 'rgb(var(--text-primary))' }}
            >
              {product.price}
            </div>
            <div className="font-mono text-xs text-muted">{product.priceNote}</div>
          </div>
          {isAvailable ? (
            product.ctaInternal ? (
              <a
                href={product.ctaHref}
                className="btn-blue py-2 px-5 text-xs flex items-center gap-1.5"
                style={isFree ? {} : { background: product.tagColor, borderColor: product.tagColor }}
              >
                {product.cta}
              </a>
            ) : (
              <a
                href={product.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-blue py-2 px-5 text-xs flex items-center gap-1.5"
                style={{ background: product.tagColor, borderColor: product.tagColor, color: '#fff' }}
              >
                {product.cta} <ExternalLink size={11} />
              </a>
            )
          ) : (
            <button
              disabled
              className="flex items-center gap-1.5 py-2 px-5 rounded-xl font-mono text-xs font-bold border opacity-50 cursor-not-allowed"
              style={{ borderColor: 'var(--color-border)', color: 'rgb(var(--text-primary) / 0.4)' }}
            >
              <Lock size={11} /> Coming Soon
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-base pt-16">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/40 to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full bg-blue opacity-[0.03] blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag size={16} className="text-blue" />
              <span className="section-label mb-0">The Shop</span>
            </div>
            <h1 className="font-sans font-bold text-5xl md:text-6xl text-primary mb-6 leading-tight">
              Tools for<br />
              <span className="text-gradient-blue">Founders.</span>
            </h1>
            <p className="font-body text-base leading-8 mb-8 max-w-xl" style={{ color: 'rgb(var(--text-primary) / 0.6)' }}>
              Templates, playbooks, toolkits, and resources built from real experience — as a Microsoft PM, lawyer, MBA, and founder.
              Everything here is designed to save you time and help you build smarter.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="mono-tag">Templates</div>
              <div className="mono-tag">Books</div>
              <div className="mono-tag">Skills Packs</div>
              <div className="mono-tag">By Kris Greenwald</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="section-label">All Products</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Custom work CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: 'var(--color-surface-2)' }}
        >
          <div>
            <div className="section-label">Custom Work</div>
            <h2 className="font-sans font-bold text-2xl text-primary mb-2">Need something specific?</h2>
            <p className="font-body text-sm text-muted max-w-md">
              Looking for a custom template, a startup legal review, or a 1:1 working session?
              Send a note and I'll get back to you within 24 hours.
            </p>
          </div>
          <a
            href="/brief"
            className="btn-blue px-8 py-3 text-sm flex-shrink-0"
          >
            Get in Touch →
          </a>
        </motion.div>
      </section>

      <NewsletterCTA />

      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue flex items-center justify-center font-sans font-bold text-white text-xs">KG</div>
            <span className="font-mono text-xs text-muted">Kris Greenwald · The Tech Translator</span>
          </div>
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Kris Greenwald.</p>
        </div>
      </footer>
    </main>
  )
}
