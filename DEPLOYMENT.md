# Invest Trust Asset Management — Deployment Guide

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (subtle fade-in only)
- **Icons**: Lucide React
- **Fonts**: Inter (body) + Playfair Display (headings) via Google Fonts

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Build for production
npm run build

# Start production server locally
npm start
```

---

## Deploy to Vercel (Recommended)

### Option 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (from project root)
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub + Vercel UI

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Vercel auto-detects Next.js — no configuration needed
5. Click **Deploy**

### Environment Variables (if needed)

Set these in Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SITE_URL=https://www.investtrustam.com
```

---

## Project Structure

```
investtrustwebsite/
├── app/
│   ├── layout.tsx              # Root layout (Navbar, Footer, ThemeProvider)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles + CSS variables
│   ├── sitemap.ts              # Auto-generated XML sitemap
│   ├── robots.ts               # Robots.txt
│   ├── not-found.tsx           # 404 page
│   ├── about/page.tsx
│   ├── solutions/page.tsx
│   ├── approach/page.tsx
│   ├── governance/page.tsx
│   ├── insights/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Blog article template
│   ├── contact/page.tsx
│   ├── consultation/page.tsx
│   └── legal/
│       ├── privacy/page.tsx
│       └── disclaimer/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Responsive nav with dropdown + dark mode
│   │   ├── Footer.tsx          # Multi-column footer with legal disclaimer
│   │   └── StickyConsultationCTA.tsx
│   ├── ui/
│   │   ├── Button.tsx          # Multi-variant button component
│   │   ├── SectionHeading.tsx  # Eyebrow + heading + subtitle
│   │   ├── AnimatedSection.tsx # Framer Motion fade-in wrappers
│   │   ├── StatCard.tsx        # KPI stat display
│   │   └── TrustBadge.tsx      # Checkmark + label badge
│   ├── sections/
│   │   ├── ContactForm.tsx     # Contact form with validation
│   │   └── ConsultationForm.tsx # Full consultation booking form
│   └── providers/
│       └── ThemeProvider.tsx   # Light/dark mode context
│
├── lib/
│   └── utils.ts                # cn() utility (clsx + tailwind-merge)
│
├── tailwind.config.ts          # Sovereign Blue theme + custom tokens
├── next.config.mjs             # Security headers + image optimization
└── vercel.json                 # Vercel deployment config
```

---

## Brand Colors

| Name          | Hex       | Usage                            |
|---------------|-----------|----------------------------------|
| Sovereign Blue | `#0B3C5D` | Primary brand, headers, buttons  |
| Gold          | `#C9A84C` | Accents, eyebrows, highlights    |
| White         | `#FFFFFF` | Light mode backgrounds           |
| Slate 900     | `#212529` | Dark mode backgrounds            |

---

## Pages

| Route              | Description                        |
|--------------------|-------------------------------------|
| `/`                | Home (Hero, Stats, Solutions, CTA)  |
| `/about`           | About Us (Team, Values, Timeline)   |
| `/solutions`       | 5 Investment Solutions              |
| `/approach`        | Investment Process (4 Pillars)      |
| `/insights`        | Blog listing + Newsletter           |
| `/insights/[slug]` | Article template with schema markup |
| `/governance`      | Governance & Risk Framework         |
| `/contact`         | Contact Form + Office Locations     |
| `/consultation`    | Consultation Booking Form           |
| `/legal/privacy`   | Privacy Policy                      |
| `/legal/disclaimer`| Investment Disclaimer               |

---

## SEO Features

- ✅ Next.js Metadata API per page
- ✅ OpenGraph + Twitter Card meta tags
- ✅ Organization + FinancialService schema (JSON-LD)
- ✅ BlogPosting schema on article pages
- ✅ Dynamic sitemap (`/sitemap.xml`)
- ✅ Robots.txt (`/robots.txt`)
- ✅ Canonical tags per page
- ✅ H1–H4 hierarchy on all pages
- ✅ Google Fonts optimised (Inter + Playfair Display)
- ✅ Security headers (X-Frame-Options, CSP, etc.)

---

## Performance Notes

- All pages are Static by default (except `/insights/[slug]` which is Dynamic)
- Framer Motion used only for subtle fade-in animations (no heavy effects)
- Google Fonts loaded with `display: swap` for optimal CLS
- Images configured for AVIF + WebP formats
- Security headers set via `next.config.mjs`

---

## Customisation Checklist

Before going live, update:

- [ ] `app/layout.tsx` → Replace `metadataBase` URL with your real domain
- [ ] `app/sitemap.ts` → Update `baseUrl`
- [ ] `app/robots.ts` → Update sitemap URL
- [ ] `components/layout/Footer.tsx` → Real contact details
- [ ] `app/contact/page.tsx` → Real office addresses + phone numbers
- [ ] Contact & Consultation forms → Wire up to real backend/email service
- [ ] Insights articles → Connect to a CMS (Sanity, Contentful, or Notion)
- [ ] `public/og-image.jpg` → Add a real Open Graph image (1200×630px)
- [ ] `public/favicon.ico` → Add real favicon files
- [ ] Legal pages → Review with legal counsel before publishing
