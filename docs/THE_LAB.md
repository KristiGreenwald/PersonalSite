<div align="center">

# 🔬 The Lab

### 5 Enterprise-Grade AI Products, Built for Humans

*By Kris Greenwald — Microsoft PM · Lawyer · MBA · Founder*

[![Products](https://img.shields.io/badge/Products-5-0000FF)](#products)
[![Live](https://img.shields.io/badge/Live-1-4ADE80)](#1--skill-stamp)
[![Beta](https://img.shields.io/badge/Beta-1-3B82F6)](#2--copycat)
[![In Dev](https://img.shields.io/badge/In_Development-3-888)](#3--digital-doula)

</div>

---

## What Is The Lab?

The Lab is a portfolio of five products built with the same technical depth as Big Tech systems — designed for real problems, real people, and startup economics. Each product includes a full case study covering:

- 🧩 **Problem** — The real-world pain point and why it exists
- 💡 **Solution** — How the product solves it
- ⚙️ **Tech Stack** — Every technology choice and why it was made
- 🎨 **Design Decisions** — UX philosophy, color rationale, and interaction patterns
- 🏷️ **Brand Identity** — Name origin, logo rationale, color palette, and typography
- 💰 **Business Model** — Monetization strategy, market size, moat, and key metrics

---

## Products

---

### 1 · Skill Stamp

> **🟢 Live** · Career Tech · [skillstamp.ai](https://skillstamp.ai)

**Tagline:** *Land the job. Stamp your skills.*

#### The Problem

75% of resumes are rejected by Applicant Tracking Systems (ATS) before a human ever reads them. The tools designed to help — generic resume builders, LinkedIn's own editor — produce one-size-fits-all documents that are precisely what ATS systems are tuned to ignore.

The real problem isn't that candidates aren't qualified. It's that they can't communicate their qualifications in the language the algorithms — and the recruiters — expect to see.

#### The Solution

Skill Stamp is an AI-powered career cockpit. Upload a job description and your background — the platform instantly generates ATS-optimized, tailored resumes and cover letters designed to get past the robots and resonate with the humans.

#### Tech Stack

| Technology | Role |
|:-----------|:-----|
| Next.js 15 | Full-stack React framework with App Router and server components |
| PostgreSQL + Prisma | Type-safe ORM for user profiles, resumes, job applications, and skills data |
| GPT-4o | Powers resume tailoring, cover letter generation, job analysis, and interview prep |
| Claude (Anthropic) | Backup model for ATS scoring, skill gap analysis, and multi-provider fallback |
| Google OAuth | One-click sign-in via NextAuth.js — no passwords |
| Vercel | Serverless deployment with edge functions and automatic previews |
| Tailwind CSS | Utility-first CSS for rapid, consistent UI development |
| Stripe | Subscription billing with Pro plan, usage metering, and webhook-based entitlements |

#### Design Philosophy

**"Microsoft meets Notion"** — professional enough for enterprise users, clean enough to feel fast.

- Blue-scale palette — signals precision and trust, not creativity
- Sidebar navigation mirrors enterprise SaaS patterns (Salesforce, Workday)
- ATS score shown as a large percentage — a quantified north star metric
- Match breakdown bars (Skills / Experience / Certs / Awards) make AI analysis feel like objective data
- "Next Best Action" card — AI-driven and proactive, not passive

#### Brand Identity

| Element | Detail |
|:--------|:-------|
| **Name** | Skill Stamp — the stamp metaphor means your skills get verified and certified for the specific job |
| **Logo** | Lightning bolt ⚡ communicates speed and power; blue square creates badge-like authority |
| **Colors** | Primary Blue `#2563EB` · Deep Blue `#1D4ED8` · Light Blue `#DBEAFE` · Background `#F8FAFC` |
| **Font** | Inter — clean, professional, legible at every size |

#### Business Model

- **Model:** Freemium SaaS — Free tier (limited tailors/month) → Pro plan ($15–29/month)
- **Market:** 12M+ active US job seekers at any given time
- **Moat:** Data network effect — the more users tailor resumes, the better the system learns what works for each role archetype
- **Key Insight:** Job searching is a high-stakes, emotional process. People pay for confidence, not just tools. The Pro plan is priced to feel like a career investment, not a subscription.

---

### 2 · CopyCat

> **🔵 Beta** · Productivity · Mac & Windows

**Tagline:** *Your clipboard, supercharged.*

#### The Problem

The system clipboard hasn't meaningfully evolved in 30 years. It holds one item. Copy something new and the last thing is gone. For power users copy-pasting code, snippets, and boilerplate across dozens of windows, this creates thousands of invisible micro-interruptions every day.

#### The Solution

CopyCat upgrades your clipboard to a 10-slot persistent memory system. Use a keyboard shortcut to save any selection into a numbered slot, then instantly paste from any slot — without switching windows or losing context.

#### Tech Stack

| Technology | Role |
|:-----------|:-----|
| Tauri 2 | Cross-platform desktop shell — React UI inside a Rust-powered native app with near-zero memory footprint |
| Rust | Clipboard read/write, global shortcut registration, HUD window management, inactivity timeout timer |
| React + TypeScript | HUD UI layer — renders numbered slots inside the Tauri webview |
| tauri-plugin-global-shortcut | OS-level keyboard shortcuts that fire even when the app isn't focused |
| tauri-plugin-clipboard-manager | System clipboard read/write on Mac and Windows |
| Enigo | Rust crate for cross-platform keyboard event simulation |
| Tauri Event Bridge | Real-time state passing from Rust → React (no polling, no REST) |

#### Design Philosophy

**"Invisible Until You Need It"** — the HUD appears only when relevant and disappears automatically.

- Bottom-right corner positioning follows OS notification conventions
- Slot labels use keyboard numbers (1–9, 0) — zero learning curve
- Frosted glass + dark background — legible on any wallpaper
- Transient mode (3s auto-hide) vs. Persistent mode (5min wake)
- Content truncated to 10 chars — enough to recognize, never cluttered

#### Business Model

- **Model:** One-time purchase ($9.99), potential team license tier
- **Market:** 500M+ knowledge workers globally who copy-paste dozens of times daily
- **Moat:** Local-first with zero cloud dependency — a trust moat in a post-privacy-awareness world
- **Key Insight:** Every competing clipboard manager is feature-bloated. CopyCat does one thing: numbered slots with instant keyboard access. The simplicity is the product.

#### What's Next: Compute Slots

The next evolution integrates a local LLM (Llama 3 or Mistral via Ollama) to create **"Compute Slots"** — specific slots programmed with AI transforms that fire the instant you copy:

| Slot | Name | What It Does |
|:----:|:-----|:-------------|
| 7 | The Summarizer | Long article → 3-bullet summary |
| 8 | The Formatter | Messy CSV/logs → clean markdown table |
| 9 | The Coder | Code block → optimized version or unit tests |

All processing happens locally — zero API cost, zero privacy risk.

---

### 3 · Digital Doula

> **⚪ In Development** · Maternal Health

**Tagline:** *Expert birth guidance. In your pocket.*

#### The Problem

Quality prenatal education and doula support costs $800–$2,000 in the US — pricing out the families who need it most. Evidence shows doula support leads to lower C-section rates, better birth outcomes, and reduced anxiety. Yet the support is only accessible to the privileged.

#### The Solution

An AI-powered maternal health companion providing affordable, evidence-based pre-birth education and 24/7 guidance — with a B2B hospital dashboard to reduce anxiety, improve outcomes, and cut costly readmissions.

#### Tech Stack

| Technology | Role |
|:-----------|:-----|
| React Native | Cross-platform mobile app (iOS + Android) |
| FastAPI + Python | Backend API for hospital dashboard and AI model orchestration |
| pgvector | Vector similarity search for RAG-based obstetric literature retrieval |
| Azure OpenAI GPT-4o | AI engine grounded in peer-reviewed obstetric literature with medical guardrails |
| FHIR APIs | HL7 FHIR-compatible integration for hospital EHR systems (Epic, Cerner) |

#### Design Philosophy

**"Calm & Clinical"** — trustworthy enough for a pregnant mother at 2am in her third trimester.

- Soft lavender and white palette — calm, not sterile
- Large tap targets — accommodates pregnancy-related fine motor changes
- Every AI response cites its evidence source

#### Business Model

- **B2C:** $9.99/month subscription for individuals
- **B2B:** Hospital SaaS license (per patient per month) — the real revenue play
- **Market:** 3.6M US births/year; hospital readmission cost savings drive the B2B ROI story
- **Key Insight:** Individual consumers are price-sensitive in healthcare, but hospital systems pay for outcomes: fewer readmissions, lower anxiety, better HCAHPS scores

---

### 4 · Health Helix

> **⚪ In Development** · Genomics

**Tagline:** *Your DNA, decoded for daily life.*

#### The Problem

Millions of people have 23andMe or AncestryDNA results sitting in a dashboard they can't interpret. The raw SNP data is genuinely valuable. The interpretation layer is almost entirely missing from the consumer market.

#### The Solution

Health Helix bridges your genetic raw data with SNPedia's variant database to surface personalized, actionable health insights across nutrition, medication responses, and trait predispositions — in plain language.

#### Tech Stack

| Technology | Role |
|:-----------|:-----|
| Python + VCF Parser | Ingest raw 23andMe / AncestryDNA / VCF format genetic data |
| pgvector + SNPedia | Precision vector search over curated SNP variant database |
| RAG + Medical Prompts | Retrieval-augmented generation with medically-grounded interpretation |
| Next.js | Web app for data upload, insight dashboard, and health profile |

#### Design Philosophy

**"Scientific But Approachable"** — making genomics feel empowering, not anxiety-inducing.

- Traffic light system for health signals — not scores
- Plain language explanations before scientific citations
- Privacy-first: local file processing where possible

#### Business Model

- **Model:** One-time analysis ($29) or subscription with ongoing updates
- **Market:** 30M+ people globally with raw genetic data files and no good way to use them
- **Key Insight:** The genomics market collapse (23andMe's regulatory/privacy issues) creates a trust vacuum that a well-designed, privacy-first product can fill

---

### 5 · Shelter Connect

> **⚪ In Development** · Social Impact · [Demo](https://connect-shelter-hope.lovable.app)

**Tagline:** *Find shelter availability and request placements for clients.*

#### The Problem

Hospital social workers spend hours calling shelters one by one to check bed availability for clients in crisis. A single placement attempt requires 15–20 calls averaging 4 minutes each. By the time they find an open bed, the client may have walked away.

The bottleneck isn't resources — it's information access. Shelter beds exist. Workers just can't see them.

#### The Solution

A search-first platform for hospital social workers and nonprofit advocates. Search real-time shelter availability filtered by city, population served, and pet-friendliness. Find an open bed and submit a placement request directly — no phone calls, no waiting.

#### Tech Stack

| Technology | Role |
|:-----------|:-----|
| React + Vite | Fast web app for hospital workstations and field use |
| Supabase (PostgreSQL) | Shelter inventory — beds, population served, pet-friendly flags, real-time updates |
| Mobile-First PWA | Progressive Web App for field advocates with spotty connectivity |
| Twilio SMS | Instant notification to shelter admins on incoming placement requests |

#### Design Philosophy

**"Built for the Case Worker, Not the Admin"** — designed for a social worker with 30 seconds to find a placement.

- Search-first UI — the first screen is filters and results, not a dashboard
- Availability badges (Beds Available / Almost Full) visible at a glance
- Population served tags (DV, Adult, Family, Youth, Veterans) front and center
- Placement request form captures client type and urgency for shelter triage

#### Business Model

- **Model:** Free for social workers and non-profits; paid admin tier for shelter organizations; government/hospital contracts for enterprise deployment
- **Market:** 400,000+ licensed US social workers, 11,000+ homeless shelters, 6,000+ DV shelters
- **Moat:** Supply-side network effect — the more shelters maintain listings, the more indispensable the tool becomes for every case worker in the region
- **Key Metric:** Time-to-placement — the one metric that matters

---

<div align="center">

**← Back to [README](../README.md)**

*Explore The Lab at [krisgreenwald.com/lab](https://krisgreenwald.com/lab)*

</div>
