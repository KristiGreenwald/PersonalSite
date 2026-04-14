import skillstampIcon from '../assets/icons/skillstamp.png'
import copycatIcon from '../assets/icons/copycat.png'
import digitalDoulaIcon from '../assets/icons/digitalDoula.png'
import healthHelixIcon from '../assets/icons/healthHelix.png'
import nonprofitIcon from '../assets/icons/nonprofit.png'

import skillstampLogo from '../assets/screenshots/skillstamp_logo.png'
import skillstampHero from '../assets/screenshots/skillstamp_hero.png'
import skillstampIconImg from '../assets/screenshots/skillstamp_icon.png'
import skillstampDashboard from '../assets/screenshots/skillstamp_dashboard.png'
import skillstampJob from '../assets/screenshots/skillstamp_job.png'

import copycatHud from '../assets/screenshots/copycat_hud.png'
import copycatHero from '../assets/screenshots/copycat_hero.png'
import copycatProblem from '../assets/screenshots/copycat_problem.png'
import copycatShortcuts from '../assets/screenshots/copycat_shortcuts.png'
import copycatSpeed from '../assets/screenshots/copycat_speed.png'

import shelterSearch from '../assets/screenshots/shelterconnect_search.png'
import shelterPlacement from '../assets/screenshots/shelterconnect_placement.png'
import shelterAdmin from '../assets/screenshots/shelterconnect_admin.png'

export const APPS = [
  {
    id: 'skillstamp',
    name: 'Skill Stamp',
    category: 'Career Tech',
    tagline: 'Land the job. Stamp your skills.',
    icon: skillstampIcon,
    accentColor: '#2563EB',
    status: 'live',
    problem: "The modern job application process is broken. Job seekers send dozens of generic resumes into the void — ATS systems filter them out before human eyes ever see them, and recruiters spend an average of 6 seconds on each resume they do review.",
    solution: "Skill Stamp is your AI-powered career cockpit. Upload a job description and your background — the platform instantly generates ATS-optimized, tailored resumes and cover letters designed to get past the robots and resonate with the humans.",
    screenshots: [skillstampLogo, skillstampHero, skillstampDashboard, skillstampJob],
    links: {
      web: 'https://skillstamp.ai',
      ios: null,
      android: null,
      productHunt: null,
    },
    getLabel: 'Try Free',
    learnings: {
      techStack: [
        { name: 'Next.js 15', role: 'Full-stack React framework with App Router and server components', category: 'Frontend' },
        { name: 'PostgreSQL + Prisma', role: 'Relational database with type-safe ORM for user profiles, resumes, job applications, and skills data', category: 'Database' },
        { name: 'GPT-4o', role: 'Powers resume tailoring, cover letter generation, job analysis, and interview prep — via OpenAI API', category: 'AI' },
        { name: 'Google OAuth', role: 'One-click sign-in via NextAuth.js — no passwords, built-in session management', category: 'Auth' },
        { name: 'Vercel', role: 'Deployment platform with serverless API routes, edge functions, and automatic previews', category: 'Infra' },
        { name: 'Tailwind CSS', role: 'Utility-first CSS for rapid, consistent UI development across the full product', category: 'Frontend' },
        { name: 'Stripe', role: 'Subscription billing with Pro plan, usage metering, and webhook-based entitlements', category: 'Payments' },
        { name: 'Claude (Anthropic)', role: 'Backup model for ATS scoring, skill gap analysis, and multi-provider AI fallback strategy', category: 'AI' },
      ],
      problem: {
        headline: 'The ATS Black Hole',
        body: "75% of resumes are rejected by Applicant Tracking Systems before a human ever reads them. The tools designed to help — generic resume builders, LinkedIn's own editor — produce one-size-fits-all documents that are precisely what ATS systems are tuned to ignore. The real problem isn't that candidates aren't qualified. It's that they can't communicate their qualifications in the language the algorithms — and the recruiters — expect to see. I'd been through this myself. As someone who has both applied to hundreds of jobs and evaluated hundreds of candidates as a PM, I knew the gap intimately.",
      },
      design: {
        headline: 'Command Center Meets Career Coach',
        body: "The design philosophy was 'Microsoft meets Notion' — professional enough for enterprise users, clean enough to feel fast. The Dashboard became a 'Pipeline Velocity' tracker, surfacing Next Best Actions rather than just showing data. I deliberately chose a monochromatic blue palette to signal trust, authority, and precision — the same signals financial and productivity tools use. Every UI decision was made by asking: if a senior recruiter saw this, would they trust the output?",
        decisions: [
          'Blue-scale palette (no indigo, no purple) — signals precision and trust, not creativity tools',
          'Sidebar navigation mirrors enterprise SaaS patterns (Salesforce, Workday) — familiar to hiring managers and PM users',
          'ATS score shown as a large percentage — gives users a quantified north star metric',
          'Match breakdown bars (Skills / Experience / Certs / Awards) — makes the AI analysis feel like objective data, not a black box',
          '"Next Best Action" card on the dashboard — AI-driven, proactive, not passive',
        ],
      },
      brand: {
        headline: 'Skill Stamp',
        tagline: 'Land the job. Stamp your skills.',
        colors: ['#2563EB', '#1D4ED8', '#DBEAFE', '#F8FAFC'],
        colorLabels: ['Primary Blue', 'Deep Blue', 'Light Blue', 'Background'],
        font: 'Inter — clean, professional, legible at every size',
        logoRationale: "The lightning bolt ⚡ icon communicates speed and power — the two things job seekers want most. The blue square creates a badge-like authority (think verification marks on social platforms). The name 'Skill Stamp' uses the stamp metaphor deliberately: your skills get verified and certified for the specific job, like a physical stamp of approval.",
      },
      business: {
        model: 'Freemium SaaS — Free tier (limited tailors/month) → Pro plan ($15–29/month)',
        market: 'US job market: 12M+ active job seekers at any given time. Primary TAM: tech and professional services candidates.',
        moat: 'Data network effect: the more users tailor resumes for specific job descriptions, the better the system learns what works for each role archetype and company.',
        insight: "The real business insight is that job searching is a high-stakes, emotional process. People pay for confidence, not just tools. The Pro plan isn't priced to compete with free tools — it's priced to feel like a career investment, not a subscription. That framing changes conversion.",
        keyMetrics: ['Resume tailors per user per month', 'ATS score improvement delta', 'Application → interview conversion rate', 'Pro plan conversion rate (free → paid)'],
      },
    },
  },
  {
    id: 'copycat',
    name: 'CopyCat',
    category: 'Productivity · Mac & Windows',
    tagline: 'Your clipboard, supercharged.',
    icon: copycatIcon,
    accentColor: '#F97316',
    status: 'beta',
    problem: "The clipboard hasn't meaningfully evolved in 30 years — it's a single slot. Copy something new and the last thing is gone. For power users copy-pasting code, snippets, addresses, or boilerplate across dozens of windows, this creates thousands of invisible micro-interruptions every day. The productivity tax is real; it's just never been measured.",
    solution: "CopyCat upgrades your clipboard to a 10-slot persistent memory system. Use a keyboard shortcut to save any selection into a numbered slot, then instantly paste from any slot — without switching windows or losing context. A minimal HUD floats at the bottom-right of your screen. Works on Mac (Cmd+Shift) and Windows (Ctrl+Shift).",
    screenshots: [copycatHero, copycatProblem, copycatShortcuts, copycatSpeed],
    links: {
      web: 'https://copycatsite.lovable.app',
      ios: null,
      android: null,
      productHunt: null,
    },
    getLabel: 'Get Beta',
    learnings: {
      techStack: [
        { name: 'Tauri 2', role: 'Cross-platform desktop shell — packages a React UI inside a Rust-powered native app. Runs on Mac and Windows with near-zero memory footprint vs. Electron.', category: 'Desktop' },
        { name: 'Rust', role: 'Backend logic: clipboard read/write, global shortcut registration, HUD window management, and the inactivity timeout timer thread.', category: 'Desktop' },
        { name: 'React + TypeScript', role: 'HUD UI layer — renders the numbered slot list inside the Tauri webview. Receives slot-update events over Tauri\'s event bridge.', category: 'Frontend' },
        { name: 'tauri-plugin-global-shortcut', role: 'Registers OS-level keyboard shortcuts that fire even when the app is not focused. Mac: Cmd+Shift+[0-9] / Cmd+Option+[0-9]. Windows: Ctrl+Shift+[0-9] / Ctrl+Alt+[0-9].', category: 'System' },
        { name: 'tauri-plugin-clipboard-manager', role: 'Reads from and writes to the system clipboard on both Mac and Windows. Used after each copy/paste shortcut fires.', category: 'System' },
        { name: 'Enigo', role: 'Rust crate that simulates keyboard events cross-platform — releases modifier keys and fires the native copy/paste commands programmatically.', category: 'System' },
        { name: 'Tauri Event Bridge', role: 'slot-update, show-hud, and hide-hud events pass state from Rust to the React HUD in real time — no polling, no REST layer.', category: 'System' },
      ],
      problem: {
        headline: 'The Single-Slot Tax',
        body: "The system clipboard is a 30-year-old design that hasn't changed on any platform. It holds one item. Every knowledge worker who's tried to move three pieces of content between two apps knows the pain — copy, switch, paste. Switch back, copy the next thing, switch again. It happens hundreds of times a day and nobody thinks to measure it. CopyCat started as a personal frustration. I was deep in a coding session, constantly switching between a doc, a terminal, and an editor, losing the previous copy every time. The solution was obvious: numbered slots with keyboard shortcuts. No mouse. No menus. Just muscle memory.",
      },
      design: {
        headline: 'Invisible Until You Need It',
        body: 'The entire design philosophy is: get out of the way. The HUD appears only when it\'s relevant — when you copy something or deliberately wake it — and disappears automatically after 3 seconds of inactivity. The persistent wake mode keeps it visible for 5 minutes for power sessions.',
        decisions: [
          'HUD position: bottom-right corner — follows OS notification conventions on both Mac and Windows, never covers primary work area',
          'Slot labels use numbers (1–9, 0) matching keyboard positions — zero cognitive load to learn',
          'Frosted glass + dark background — legible on any desktop wallpaper, never jarring',
          'Transient mode (3s auto-hide) vs. Persistent mode (5min) — two distinct use patterns served by one shortcut',
          'Content truncated to 10 chars in HUD — enough to recognize what\'s in each slot, never cluttered',
          'Transparent, always-on-top, decoration-free window — disappears visually when slots are empty',
        ],
      },
      brand: {
        headline: 'CopyCat',
        tagline: 'Your clipboard, supercharged.',
        colors: ['#F97316', '#EA580C', '#FED7AA', '#FFF7ED'],
        colorLabels: ['Primary Orange', 'Deep Orange-Red', 'Soft Peach', 'Cream Background'],
        font: 'System font — matches the native OS feel on both Mac (San Francisco) and Windows (Segoe UI)',
        logoRationale: 'The cat silhouette on a copy-document icon is a playful visual pun on the product name. The black-and-white execution keeps it professional and icon-friendly at small sizes. The name "CopyCat" is intentionally memorable — it\'s a word everyone knows, repurposed to mean something precise in the product context.',
      },
      business: {
        model: 'One-time purchase ($9.99) for individuals. Potential team license tier for dev-heavy companies.',
        market: 'Desktop power users on Mac and Windows: developers, designers, writers, researchers, PMs. Estimated 500M+ knowledge workers globally who copy-paste dozens of times a day.',
        moat: 'Local-first with zero cloud dependency — no subscription, no data concerns. In a post-privacy-awareness world, that\'s a trust moat most productivity apps can\'t claim.',
        insight: 'Every competing clipboard manager (Paste, ClipMenu, Pastebot, Raycast clipboard) is feature-bloated. They try to be a full snippet manager, a history browser, a search tool. CopyCat does one thing: numbered slots with instant keyboard access. The simplicity is the product.',
        keyMetrics: ['Slots used per session', 'Daily shortcut fire count', 'Paste-to-copy ratio (measures if users trust the tool)', 'Word-of-mouth installs'],
      },
      future: {
        headline: 'Compute Slots',
        subheadline: 'From storage utility to workflow abstraction platform.',
        body: "The next evolution of CopyCat moves beyond storing text. By integrating a local LLM (Llama 3 or Mistral via Ollama), specific slots become \"Compute Slots\" — programmed with AI transforms that fire the instant you copy. Because the model runs locally, there's zero API cost and zero privacy risk. The transformation happens invisibly in the background before you ever paste.",
        slots: [
          { num: 7, name: 'The Summarizer', input: 'A long article or document', output: 'A 3-bullet point summary — ready to paste anywhere', color: '#A855F7' },
          { num: 8, name: 'The Formatter', input: 'A messy CSV, log dump, or raw data', output: 'A clean, markdown-ready table', color: '#3B82F6' },
          { num: 9, name: 'The Coder', input: 'A block of Python or any code', output: 'An optimized version or a full unit test suite', color: '#10B981' },
        ],
        insight: "This turns CopyCat into an invisible AI layer that sits between every app on your computer. You never open a browser. You never leave your current window. You just copy — and the right thing comes out the other side.",
      },
    },
  },
  {
    id: 'digitalDoula',
    name: 'Digital Doula',
    category: 'Health · Maternal',
    tagline: 'Expert birth guidance. In your pocket.',
    icon: digitalDoulaIcon,
    accentColor: '#9966FF',
    status: 'development',
    problem: "Quality prenatal education and doula support costs $800–$2,000 in the US — pricing out the families who need it most. New mothers navigate pregnancy with fragmented information from Google, outdated books, and overwhelmed OBs with 7-minute appointment slots.",
    solution: "Digital Doula is an AI-powered maternal health companion providing affordable, evidence-based pre-birth education and 24/7 guidance — with a B2B hospital dashboard to reduce anxiety, improve outcomes, and cut costly readmissions.",
    screenshots: [],
    links: { web: null, ios: null, android: null, productHunt: null },
    getLabel: 'Coming Soon',
    learnings: {
      techStack: [
        { name: 'React Native', role: 'Cross-platform mobile app for iOS and Android with a single codebase', category: 'Mobile' },
        { name: 'FastAPI + Python', role: 'Backend API for the B2B hospital dashboard and AI model orchestration', category: 'Backend' },
        { name: 'pgvector', role: 'Vector similarity search in PostgreSQL for RAG-based obstetric literature retrieval', category: 'Database' },
        { name: 'Azure OpenAI GPT-4o', role: 'AI engine grounded in peer-reviewed obstetric literature with medical guardrails', category: 'AI' },
        { name: 'FHIR APIs', role: 'HL7 FHIR-compatible integration layer for hospital EHR systems (Epic, Cerner)', category: 'Integration' },
      ],
      problem: { headline: 'The $2,000 Access Gap', body: "In the US, hiring a birth doula costs $800–$2,000 out of pocket — and isn't covered by most insurance. The evidence for doula support is unambiguous: lower C-section rates, better birth outcomes, reduced anxiety. Yet the support is only accessible to the privileged. Digital Doula is the infrastructure layer for equitable maternal care." },
      design: { headline: 'Calm & Clinical', body: 'Every design decision was made to feel trustworthy enough for a pregnant mother in her third trimester at 2am.', decisions: ['Soft lavender and white palette — calm, not clinical', 'Large tap targets — accommodates pregnancy-related fine motor changes', 'Evidence-based AI responses — every answer cites its source'] },
      brand: { headline: 'Digital Doula', tagline: 'Expert birth guidance. In your pocket.', colors: ['#9966FF', '#7C3AED'], colorLabels: ['Purple', 'Deep Purple'], font: 'Nunito — warm, approachable, readable', logoRationale: 'The doula metaphor grounds the brand in human, caring support rather than cold technology. The purple signals wisdom and calm.' },
      business: { model: 'B2C: $9.99/month subscription. B2B: Hospital SaaS license ($X per patient per month)', market: '3.6M US births/year. Hospital readmission cost savings are the B2B ROI story.', moat: 'Clinical trust — the product is grounded in evidence-based obstetrics, which creates a compliance moat that generic AI chatbots cannot easily clear.', insight: 'The B2B play is where the real revenue is. Individual consumers are price-sensitive in healthcare, but hospital systems will pay for outcomes.', keyMetrics: ['User anxiety score reduction', 'Appointment no-show rate', 'Hospital readmission reduction', 'Net Promoter Score'] },
    },
  },
  {
    id: 'healthHelix',
    name: 'Health Helix',
    category: 'Health · Genomics',
    tagline: 'Your DNA, decoded for daily life.',
    icon: healthHelixIcon,
    accentColor: '#00CCFF',
    status: 'development',
    problem: "Millions of people have 23andMe or AncestryDNA results sitting in a dashboard they can't interpret. The raw SNP data is there — but translating it into actionable health intelligence requires a PhD or a $500/hr consultation.",
    solution: "Health Helix bridges your genetic raw data with SNPedia's variant database to surface personalized, actionable health insights across nutrition, medication responses, and trait predispositions — in plain language.",
    screenshots: [],
    links: { web: null, ios: null, android: null, productHunt: null },
    getLabel: 'Coming Soon',
    learnings: {
      techStack: [
        { name: 'Python + VCF Parser', role: 'Ingest raw 23andMe / AncestryDNA / VCF format genetic data files', category: 'Data' },
        { name: 'pgvector + SNPedia', role: 'Precision vector search over curated SNP variant database', category: 'Database' },
        { name: 'RAG + Medical Prompts', role: 'Retrieval-augmented generation with medically-grounded interpretation layer', category: 'AI' },
        { name: 'Next.js', role: 'Web app for data upload, insight dashboard, and health profile', category: 'Frontend' },
      ],
      problem: { headline: 'The Genomics Translation Gap', body: "23andMe created a consumer genomics market worth billions — then left users with a dashboard they can't act on. The raw data is genuinely valuable. The interpretation layer is almost entirely missing from the consumer market." },
      design: { headline: 'Scientific But Approachable', body: 'The challenge is making genomics feel empowering, not anxiety-inducing.', decisions: ['Traffic light system for health signals — not scores', 'Plain language explanations before scientific citations', 'Privacy-first: local file processing where possible'] },
      brand: { headline: 'Health Helix', tagline: 'Your DNA, decoded for daily life.', colors: ['#00CCFF', '#0088BB'], colorLabels: ['Cyan', 'Deep Cyan'], font: 'Inter + mono for data display', logoRationale: 'The double-helix motif is universal in genomics — Health Helix makes it warm and accessible rather than sterile.' },
      business: { model: 'One-time analysis ($29) or subscription with ongoing updates as SNPedia grows', market: '30M+ people globally with 23andMe/Ancestry raw data files — and no good way to use them', moat: 'Data depth: the more SNPs we index from SNPedia and peer-reviewed literature, the more valuable each analysis becomes.', insight: 'The genomics market collapsed when 23andMe ran into regulatory and privacy problems. That creates a trust vacuum a well-designed, privacy-first product can fill.', keyMetrics: ['Variants analyzed per user', 'Insight open rate', 'Subscription renewal rate'] },
    },
  },
  {
    id: 'nonprofit',
    name: 'Shelter Connect',
    category: 'Social Impact · Web App',
    tagline: 'Find shelter availability and request placements for clients.',
    icon: nonprofitIcon,
    accentColor: '#0D9488',
    status: 'development',
    problem: "Hospital social workers and nonprofit advocates spend hours on the phone calling shelters one by one to check bed availability for clients in crisis. By the time they find an open bed, the situation has often escalated — or the client has walked away.",
    solution: "Shelter Connect is a tool for hospital social workers and nonprofit advocates. Search real-time shelter availability filtered by city, population served, and pet-friendliness. Find an open bed and submit a placement request directly from the platform — no phone calls, no waiting.",
    screenshots: [shelterSearch, shelterPlacement, shelterAdmin],
    links: { web: 'https://connect-shelter-hope.lovable.app', ios: null, android: null, productHunt: null },
    getLabel: 'View App',
    learnings: {
      techStack: [
        { name: 'React + Vite', role: 'Fast web app — the primary user is a social worker on a browser at a hospital workstation or in the field', category: 'Web' },
        { name: 'Supabase (PostgreSQL)', role: 'Shelter inventory database — beds available, population served, pet-friendly flags, real-time updates', category: 'Database' },
        { name: 'Mobile-First PWA', role: 'Progressive Web App — works on phones and tablets for field-based advocates with spotty connectivity', category: 'Mobile' },
        { name: 'Twilio SMS', role: 'Notifies shelter admins of incoming placement requests instantly — no app install required', category: 'Comms' },
      ],
      problem: { headline: 'The Phone Tree Bottleneck', body: "Human services coordination runs on phone trees and spreadsheets built in 2003. A hospital social worker trying to place a discharged patient into emergency housing makes 15–20 calls per placement attempt. Each call averages 4 minutes. The patient waits in a discharge hallway. Sometimes they leave before placement is secured. The bottleneck isn't resources — it's information access. Shelter beds exist. Workers just can't see them." },
      design: { headline: 'Built for the Case Worker, Not the Admin', body: 'The primary user is a hospital social worker with 30 seconds to find a placement while managing three other patients. Every screen was designed for that moment — minimal clicks, clear availability signals, direct action.', decisions: ['Search-first UI — the first screen is a filter and results list, not a dashboard', 'Availability badges (Beds Available / Almost Full) visible at a glance without opening a detail page', 'Placement request form captures client type and urgency — gives shelters what they need to respond', 'Population served tags (DV, Adult, Family, Youth, Veterans) front and center on each card'] },
      brand: { headline: 'Shelter Connect', tagline: 'Find shelter availability and request placements for clients.', colors: ['#0D9488', '#134E4A', '#CCFBF1'], colorLabels: ['Teal', 'Deep Teal', 'Mint'], font: 'Inter — clean, readable at every size, accessible on low-end devices', logoRationale: 'The teal/green color system signals safety, availability, and action — the exact emotional register a social worker needs when a client is in crisis. The building/bed icon reinforces the shelter context at a glance.' },
      business: { model: 'Free for non-profits and social workers. Paid admin tier for shelter organizations to manage their listings. Government/hospital system contracts for enterprise deployment.', market: 'US: 400,000+ licensed social workers, 11,000+ homeless shelters, 6,000+ DV shelters. Hospital discharge planning is a $2B+ market.', moat: 'Supply-side network effect — the more shelters that maintain real-time listings, the more indispensable the tool becomes for every case worker in the region.', insight: 'The go-to-market must be free for the demand side (social workers) and low-friction for the supply side (shelters). Revenue comes from hospital systems and county governments who pay for outcomes: faster discharges, lower readmissions, better client tracking.', keyMetrics: ['Time-to-placement (the one metric that matters)', 'Placement request completion rate', 'Shelter listing freshness (last updated)', 'Case worker retention / weekly active use'] },
    },
  },
]
