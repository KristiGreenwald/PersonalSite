<div align="center">

# ⚡ Kris Greenwald — The Tech Translator

**Big Tech Insight. Startup Execution.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0050?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/License-All_Rights_Reserved-333)](./LICENSE)

*Microsoft PM · Lawyer · MBA · Founder*
*Building enterprise-grade AI tools for founders who move fast.*

[🔬 The Lab](#-the-lab) · [📖 The Startup MBA](#-the-startup-mba) · [🎬 Videos](#-videos) · [🛒 The Shop](#-the-shop) · [📬 The Brief](#-the-brief)

</div>

---

## 🧭 What Is This?

This is the source code for **krisgreenwald.com** — a personal portfolio and content hub built by [Kris Greenwald](https://github.com/kristigordon). It serves as:

- **The Lab** — Case studies for 5 enterprise-grade AI applications across career tech, productivity, maternal health, genomics, and social impact
- **The Startup MBA** — A free, 13-chapter interactive book teaching startup strategy through the stories of Airbnb, Stripe, OpenAI, Tesla, and 60+ iconic companies
- **The Brief** — A weekly newsletter translating Big Tech AI news into actionable startup moves
- **Videos** — Deep-dive startup playbook episodes + daily "News Translator" shorts
- **The Shop** — Digital products, templates, and toolkits for founders

---

## 🏗️ Tech Stack

| Layer | Technology | Purpose |
|:------|:-----------|:--------|
| **Framework** | React 19 | Component architecture with hooks and context |
| **Build Tool** | Vite 8 | Lightning-fast HMR and optimized production builds |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS with custom design tokens |
| **Animation** | Framer Motion 12 | Spring physics, scroll-triggered reveals, and layout animations |
| **Routing** | React Router 7 | Client-side routing with 6 page views |
| **Icons** | Lucide React | Consistent, tree-shakeable icon set |
| **Fonts** | Space Grotesk · Inter · JetBrains Mono | Display / body / code typography triple |

---

## 🗂️ Project Structure

```
PersonalSite/
├── public/                     # Static assets (favicon, icon sprite)
├── src/
│   ├── assets/                 # Images, icons, screenshots
│   │   ├── icons/              # App icons (5 products)
│   │   └── screenshots/        # Product screenshots & book cover
│   ├── components/             # Reusable UI components
│   │   ├── AppCard.jsx         # Product card with status indicators
│   │   ├── AppDetailPage.jsx   # Full case-study overlay
│   │   ├── AppModal.jsx        # Quick-view product modal
│   │   ├── ChapterReader.jsx   # Chapter 1 — full interactive reader
│   │   ├── Chapter2Reader.jsx  # Chapter 2 reader
│   │   ├── ...                 # Chapters 3–13 readers
│   │   ├── Nav.jsx             # Global navigation bar
│   │   └── NewsletterCTA.jsx   # Newsletter signup component
│   ├── context/
│   │   └── ThemeContext.jsx     # Dark/light theme provider
│   ├── data/
│   │   ├── apps.js             # Product data (5 apps with full case studies)
│   │   ├── articles.js         # Chapter metadata (13 chapters)
│   │   └── videos.js           # Video catalog (8 episodes)
│   ├── pages/
│   │   ├── HomePage.jsx        # Hero + section teasers + previews
│   │   ├── LabPage.jsx         # Product portfolio grid
│   │   ├── ArticlesPage.jsx    # Startup MBA chapter browser
│   │   ├── VideosPage.jsx      # Video gallery with series filters
│   │   ├── ShopPage.jsx        # Digital products marketplace
│   │   └── BriefPage.jsx       # Newsletter landing page
│   ├── App.jsx                 # Root with routing & theme provider
│   ├── App.css                 # Global styles & design tokens
│   ├── index.css               # Tailwind directives
│   └── main.jsx                # Entry point
├── index.html                  # HTML shell with meta & fonts
├── tailwind.config.js          # Theme extensions
├── vite.config.js              # Vite configuration
├── postcss.config.js           # PostCSS + Autoprefixer
└── package.json                # Dependencies & scripts
```

---

## 🔬 The Lab

Five AI-powered products — each with a full case study covering problem, solution, tech stack, design decisions, brand identity, and business model.

| # | Product | Category | Status | Description |
|:-:|:--------|:---------|:------:|:------------|
| 1 | **[Skill Stamp](https://skillstamp.ai)** | Career Tech | 🟢 Live | AI-powered resume tailoring that beats ATS systems — generates optimized resumes and cover letters from any job description |
| 2 | **CopyCat** | Productivity | 🔵 Beta | 10-slot persistent clipboard manager for Mac & Windows, built with Tauri 2 + Rust — keyboard-first, zero cloud dependency |
| 3 | **Digital Doula** | Maternal Health | ⚪ Dev | AI maternal health companion with B2B hospital dashboard — evidence-based prenatal education at 1/100th the cost of a human doula |
| 4 | **Health Helix** | Genomics | ⚪ Dev | Translates raw 23andMe/AncestryDNA data into actionable health insights using SNPedia + RAG pipelines |
| 5 | **Shelter Connect** | Social Impact | ⚪ Dev | Real-time shelter bed availability for hospital social workers — replaces 15-call phone trees with one search |

> 📄 **Deep dive:** See [`docs/THE_LAB.md`](./docs/THE_LAB.md) for detailed case studies on each product.

---

## 📖 The Startup MBA

A free, 13-chapter interactive book embedded directly in the site. Each chapter teaches a core startup concept through the real stories of iconic companies.

| Ch. | Title | Topic | Companies Featured |
|:---:|:------|:------|:-------------------|
| 01 | The Subscription Revolution | Business Models | Salesforce, Spotify, Dollar Shave Club |
| 02 | The Marketplace Model | Market Sizing & Validation | Airbnb, Etsy, Instacart |
| 03 | Freemium & Viral Growth | Go-To-Market Strategy | Dropbox, Slack, Canva |
| 04 | API-First Startups | Monetization & Pricing | Stripe, Twilio, Plaid |
| 05 | On-Demand Everything | Product & UX | Uber, DoorDash, TaskRabbit |
| 06 | Hardware-Enabled Services | Scaling & Operations | Peloton, Ring, Oura |
| 07 | Second to None | Fundraising & Finance | Lyft, Netflix, Warby Parker |
| 08 | Vertical Integration | Legal & Regulatory | Tesla, Amazon, Warby Parker |
| 09 | Open Source Monetization | Leadership & Culture | MongoDB, GitLab, Elastic |
| 10 | Decentralization | Data & Metrics | Coinbase, OpenSea, Helium |
| 11 | AI-Powered Startups | Pivots & Iteration | OpenAI, Anthropic, Jasper |
| 12 | When the Model Breaks | Exit Strategies | Fab.com, MoviePass, Webvan |
| 13 | Building Your Startup Playbook | Capstone · Bonus | All models combined |

> 📄 **Deep dive:** See [`docs/THE_STARTUP_MBA.md`](./docs/THE_STARTUP_MBA.md) for a full chapter-by-chapter breakdown with key lessons and featured stories.

---

## 🎬 Videos

Two content series designed for founders:

| Series | Format | Focus |
|:-------|:-------|:------|
| **Startup Playbook** | Long-form (11–20 min) | Deep dives into subscription models, marketplace trust, freemium traps, vertical integration, and pivot frameworks |
| **News Translator** | Short-form (4–6 min) | Weekly AI & tech news decoded into concrete startup implications |

---

## 🛒 The Shop

Digital products and resources for builders:

| Product | Type | Status |
|:--------|:-----|:------:|
| **The Startup MBA** | Book (13 chapters) | ✅ Free |
| **Claude Code Skills** | AI dev workflow pack | 🔜 Coming Soon |
| **Startup Pitch Deck Templates** | Investor-ready slides | 🔜 Coming Soon |
| **Startup Legal Templates** | NDA, SAFE, IP assignment | 🔜 Coming Soon |
| **AI Product Manager Toolkit** | PRDs, specs, workflows | 🔜 Coming Soon |
| **From 0 to MVP** | 30-day cohort course | 📋 Waitlist |

---

## 📬 The Brief

*The AI Builder's Brief* — a free weekly newsletter:

- Big Tech news translated into plain-language startup moves
- New tools and apps from The Lab as they launch
- Early access to Startup MBA chapters
- Honest takes from a Microsoft PM / Lawyer / MBA — no hype

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/kristigordon/PersonalSite.git
cd PersonalSite

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
|:--------|:------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## 🎨 Design System

The site uses a custom design token system with dark/light theme support:

- **Primary font:** Space Grotesk — bold, geometric display type
- **Body font:** Inter — clean, highly readable body copy
- **Code font:** JetBrains Mono — monospaced for tags, labels, and data
- **Accent colors:** Electric blue (`#0000FF`) + Neon green (`#CCFF00`)
- **Animations:** Scroll-triggered reveals, spring physics, parallax floating cards

---

## 📄 Documentation

| Document | Description |
|:---------|:------------|
| [`docs/THE_STARTUP_MBA.md`](./docs/THE_STARTUP_MBA.md) | Full chapter-by-chapter guide to the 13-chapter Startup MBA book |
| [`docs/THE_LAB.md`](./docs/THE_LAB.md) | Detailed case studies for all 5 products in The Lab |

---

<div align="center">

**Built by [Kris Greenwald](https://github.com/kristigordon)** · Microsoft PM · JD/MBA · Founder

*© 2026 Kris Greenwald. All rights reserved.*

</div>
