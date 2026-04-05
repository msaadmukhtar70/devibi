# Devibi — Phases 1 to 5
# Phase 1: Critical Fixes through Phase 5: About Page Updates

---

## PHASE 1: Critical Fixes
## Complete before building any new pages

### 1.1 Fix the Team Page

The `/team` page lists fake team member names (Abraham Maslo, Henry Fayol, Adam Smith, Willium Robert, Jack Fox, Homi Corn). This is a critical trust issue that will cause serious credibility damage with any serious buyer.

**Action:** Replace ALL team member content with a "Work With Us" page.

New page content:
```
H1: Work With Devibi

[Intro paragraph — 2-3 sentences about the team being senior-only, remote-first, UK-registered]

H2: What We Look For
[3-4 bullet points about the type of people Devibi works with]

H2: Open Roles
[If no current roles: "We're not actively hiring right now. But if you're a senior product designer, developer or strategist who aligns with how we work, we'd love to hear from you."]
[Email: hello@devibi.com]
```

Meta:
```
title: Work With Us | Devibi
description: We're a senior-only, remote-first software development agency registered in Northern Ireland, UK. Interested in working together? Get in touch.
canonical: https://www.devibi.com/team
```

---

### 1.2 Fix All Title Tag Double-Branding

Search codebase for all instances of `| Devibi — Devibi` or `| Devibi - Devibi` and fix:
```bash
# Find offending titles
grep -r "Devibi — Devibi\|Devibi - Devibi" --include="*.tsx" --include="*.ts" .
```

Fix rule: one `| Devibi` at the end, nothing after it.

Known affected pages: `/about`, `/pricing`. Audit all pages.

---

### 1.3 Fix Blog Heading Hierarchy

**File:** `app/blogs/mvp-go-to-market-strategy/page.tsx` (and all blog post files)

Issues:
1. H1 text is being repeated as an H2 immediately below — remove the duplicate H2
2. Main content sections use H3 when they should use H2 (no H2 exists between H1 and H3)

Correct structure:
```
H1: Don't Just Ship Features, Ship a Business: A Go-to-Market Playbook for Your MVP
H2: Stop Hiding and Start Selling (Before You're 'Ready')
H2: Nail Your 'Pain-Point' Messaging, Not Your Features
H2: Instrument 'Aha!' Moment Analytics from Day One
H2: Create a High-Touch, Manual Onboarding Process
H2: Key Takeaways for Founders
```

Apply same fix to all 3 existing blog posts.

---

### 1.4 Fix Service Page Stat Blocks

**Affected:** `/services/mvp-sprint` and likely other service pages.

Stat callouts ("98%", "10 Weeks to MVP") are incorrectly using H3 tags. Replace with:
```jsx
<div className="text-center">
  <p
    className="font-raleway text-[72px] lg:text-[96px] font-bold leading-none"
    aria-label="[Full description, e.g. 98 percent on-time delivery]"
  >
    98%
  </p>
  <p className="font-dmSans text-[15px] text-colorCodGray mt-2">
    On-time delivery
  </p>
</div>
```

---

### 1.5 Fix FAQ Accessibility

**Affected:** All pages with FAQ accordion sections.

Current implementation uses `+` divs without ARIA controls. Replace FAQ accordion component with accessible version:

```tsx
'use client'
import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-0 divide-y divide-colorCodGray/20">
      {items.map((item, index) => (
        <div key={index} className="py-2">
          <button
            className="w-full flex justify-between items-center py-4 font-raleway text-[18px] font-semibold text-left hover:text-colorOrangyRed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-2 rounded"
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className={`text-colorOrangyRed text-[24px] transition-transform duration-200 ${openIndex === index ? 'rotate-45' : ''}`}
            >
              +
            </span>
          </button>
          <div
            id={`faq-answer-${index}`}
            role="region"
            className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
          >
            <p className="font-dmSans text-[15px] text-colorCodGray pb-4 pr-8">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
```

---

### 1.6 Fix Video Play Button

**Affected:** Homepage and any page with embedded video.

Replace `<div>` play button with semantic `<button>`:
```jsx
<button
  aria-label="Play project walkthrough video"
  className="absolute inset-0 flex items-center justify-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-4"
  onClick={handlePlay}
>
  <span className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
    <span aria-hidden="true" className="text-colorOrangyRed">{playIcon}</span>
  </span>
</button>
```

---

### 1.7 Add UK Trust Signal to Footer

In the footer component, add below copyright:
```jsx
<p className="font-dmSans text-[13px] text-colorCodGray/60 mt-2">
  © {new Date().getFullYear()} Devibi. All rights reserved.
  <span className="mx-2">·</span>
  UK Registered Company · Northern Ireland
</p>
```

---

### 1.8 Add Missing `lang` Attribute

Check `app/layout.tsx` — the `<html>` tag must have `lang="en-GB"` (not `lang="en"` — use British English locale since targeting UK):
```tsx
<html lang="en-GB">
```

---

### 1.9 Add `rel="noopener noreferrer"` to External Links

All external links (opening in new tab) must have:
```jsx
<a href="[external-url]" target="_blank" rel="noopener noreferrer">
```

Search codebase:
```bash
grep -rn 'target="_blank"' --include="*.tsx" . | grep -v 'noopener'
```

Fix any that are missing `rel="noopener noreferrer"`.

---

## PHASE 2: Navigation Restructure

### 2.1 Header Navigation

Replace existing navigation with:
```
[Devibi Logo]   Solutions ▾   Services ▾   Work   Blog   Pricing   [Start a Project →]
```

**Solutions dropdown** (4 items with descriptors):
```jsx
const solutionsNav = [
  {
    title: 'For SaaS Founders',
    description: 'Build, launch and activate your product',
    href: '/solutions/saas-founders',
  },
  {
    title: 'For Law Firms',
    description: 'AI tools, client portals, case management',
    href: '/solutions/law-firms',
  },
  {
    title: 'For Real Estate',
    description: 'CRMs, listing platforms, agent apps',
    href: '/solutions/real-estate',
  },
  {
    title: 'For Accounting Firms',
    description: 'AI automation, client portals, reporting',
    href: '/solutions/accounting-firms',
  },
]
```

**Services dropdown** — 3-column mega menu:
```jsx
const servicesNav = {
  strategy: [
    { title: 'Launch Blueprint', href: '/services/launch-blueprint' },
    { title: 'Product Discovery', href: '/services/product-discovery' },
    { title: 'Technical Workshop', href: '/services/technical-workshop' },
  ],
  build: [
    { title: 'MVP Sprint', href: '/services/mvp-sprint' },
    { title: 'Web Development', href: '/services/web-development' },
    { title: 'Mobile App Development', href: '/services/mobile-app-development' },
    { title: 'Custom MVP Development', href: '/services/custom-mvp-development' },
    { title: 'No-Code Development', href: '/services/no-code-development' },
    { title: 'Dedicated Team', href: '/services/dedicated-team' },
    { title: 'Team Extension', href: '/services/team-extension' },
  ],
  designAndGrowth: [
    { title: 'Website Design', href: '/services/website-design' },
    { title: 'Web App Design', href: '/services/web-app-design' },
    { title: 'UX Audit', href: '/services/ux-audit' },
    { title: 'Product Redesign', href: '/services/product-redesign' },
    { title: 'Activation Lift', href: '/services/activation-lift' },
    { title: 'Practical AI Pilot', href: '/services/practical-ai' },
  ],
}
```

**Accessibility for navigation:**
```jsx
<nav aria-label="Main navigation">
  {/* dropdown trigger */}
  <button
    aria-expanded={isOpen}
    aria-haspopup="true"
    aria-controls="solutions-dropdown"
  >
    Solutions
  </button>
  <div id="solutions-dropdown" role="menu" hidden={!isOpen}>
    {/* items */}
  </div>
</nav>
```

---

### 2.2 Footer Restructure

4-column footer layout:
```jsx
const footerNav = {
  solutions: [
    { title: 'For SaaS Founders', href: '/solutions/saas-founders' },
    { title: 'For Law Firms', href: '/solutions/law-firms' },
    { title: 'For Real Estate', href: '/solutions/real-estate' },
    { title: 'For Accounting Firms', href: '/solutions/accounting-firms' },
  ],
  services: [
    { title: 'MVP Sprint', href: '/services/mvp-sprint' },
    { title: 'Practical AI Pilot', href: '/services/practical-ai' },
    { title: 'Web Development', href: '/services/web-development' },
    { title: 'Mobile App Development', href: '/services/mobile-app-development' },
    { title: 'Launch Blueprint', href: '/services/launch-blueprint' },
    { title: 'View All Services →', href: '/services' },
  ],
  work: [
    { title: 'Portfolio', href: '/portfolio' },
    { title: 'Blog', href: '/blogs' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'FAQ', href: '/faq' },
  ],
  company: [
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contact' },
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
  ],
}
```

Footer nav semantic markup:
```jsx
<footer>
  <nav aria-label="Footer navigation">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div>
        <h3 className="font-raleway text-[14px] font-bold uppercase tracking-wider mb-4">Solutions</h3>
        <ul className="space-y-2">
          {footerNav.solutions.map(link => (
            <li key={link.href}>
              <a href={link.href} className="font-dmSans text-[14px] hover:text-colorOrangyRed">
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* repeat for other columns */}
    </div>
  </nav>
  <p className="font-dmSans text-[13px] text-colorCodGray/60 mt-8">
    © {new Date().getFullYear()} Devibi. All rights reserved. · UK Registered Company · Northern Ireland
  </p>
</footer>
```

---

### 2.3 Breadcrumbs Component

Create a reusable breadcrumb component at `components/Breadcrumb.tsx`:
```tsx
interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol
        className="flex flex-wrap items-center gap-2 font-dmSans text-[14px] text-colorCodGray/60"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-2"
            itemScope
            itemType="https://schema.org/ListItem"
            itemProp="itemListElement"
          >
            {item.href ? (
              <a
                href={item.href}
                className="hover:text-colorOrangyRed transition-colors"
                itemProp="item"
              >
                <span itemProp="name">{item.label}</span>
              </a>
            ) : (
              <span className="text-colorCodGray" itemProp="name" aria-current="page">
                {item.label}
              </span>
            )}
            <meta itemProp="position" content={String(index + 1)} />
            {index < items.length - 1 && (
              <span aria-hidden="true" className="text-colorCodGray/40">/</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
```

Add to all interior pages:
```tsx
// Example: Solutions — Law Firms page
<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'For Law Firms' },
]} />
```

---

## PHASE 3: New Solutions Pages

### Page Template (use for all 4 solutions pages)

```tsx
import type { Metadata } from 'next'
import { Breadcrumb } from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: '[Title] | Devibi',
  description: '[150-160 char description]',
  alternates: {
    canonical: 'https://www.devibi.com/solutions/[slug]',
  },
  openGraph: {
    title: '[Title] | Devibi',
    description: '[Description]',
    url: 'https://www.devibi.com/solutions/[slug]',
    siteName: 'Devibi',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: 'https://www.devibi.com/og/[slug].jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '[Title] | Devibi',
    description: '[Description]',
    images: ['https://www.devibi.com/og/[slug].jpg'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '[Solution Name]',
  description: '[Description]',
  provider: { '@type': 'Organization', name: 'Devibi', url: 'https://www.devibi.com' },
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.devibi.com' },
    { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://www.devibi.com/solutions' },
    { '@type': 'ListItem', position: 3, name: '[Page Title]', item: 'https://www.devibi.com/solutions/[slug]' },
  ],
}

export default function SolutionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main>
        <div className="global-container mx-auto px-4">
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: '[Page Title]' },
          ]} />
        </div>
        {/* Page sections */}
      </main>
    </>
  )
}
```

---

### 3.1 /solutions/saas-founders

**Metadata:**
```
title: SaaS MVP Development Agency UK | Devibi
description: We build B2B SaaS products for UK founders. Fixed-price MVP sprints, weekly demos, and an obsession with user activation. UK-registered agency.
canonical: https://www.devibi.com/solutions/saas-founders
og:image: /og/saas-founders.jpg
```

**Page sections in order:**

**Section 1 — Hero**
```
H1: Custom SaaS Development for UK Founders
<p>: We build B2B SaaS products that drive user activation — not just features nobody uses. UK-registered agency, senior team, fixed-price sprints.
Primary CTA: "Book a Backlog Tear-Down" → /contact
Secondary CTA: "See Our Work" → /portfolio
```

**Section 2 — Pain Points** (`bg-colorLinenRuffle`)
```
H2: Sound Familiar?
3 cards (H3 inside each):
H3: You've shipped features but users aren't activating
H3: Your dev agency disappears for weeks between updates
H3: You don't know if you're building the right thing
```

**Section 3 — Services**
```
H2: How We Help
4 service cards — each links to service page:
- Launch Blueprint → /services/launch-blueprint
- MVP Sprint → /services/mvp-sprint
- Activation Lift → /services/activation-lift
- Practical AI Pilot → /services/practical-ai
```

**Section 4 — Case Studies**
```
H2: SaaS Products We've Built
Pull 3 portfolio cards: Fractal Pay, Finpilot Mobile, Terra Analytics
Each links to /portfolio/[slug]
```

**Section 5 — Process**
```
H2: Our Process
5 numbered steps (use <ol><li> — NOT headings for the numbers):
1. Discovery
2. Design
3. Build
4. Test
5. Launch
```

**Section 6 — CTA** (`bg-black text-white`)
```
H2: Ready to Build a Product Your Customers Love?
CTA: "Start a Project" → /contact
Secondary: "See Pricing" → /pricing
```

---

### 3.2 /solutions/law-firms

**Metadata:**
```
title: Software Development for UK Law Firms | Devibi
description: We build AI-powered legal software for UK law firms — client portals, intake automation, document AI tools and case management systems. UK-registered agency.
canonical: https://www.devibi.com/solutions/law-firms
og:image: /og/law-firms.jpg
```

**Page sections in order:**

**Section 1 — Hero**
```
H1: AI-Powered Software for UK Law Firms
<p>: From client intake automation to AI document tools — we build legal software that actually gets used. UK-registered. Senior team. Fixed-price pilots.
CTA: "Book a Free Discovery Call" → /contact
Secondary: "See Our Work" → /portfolio
```

**Section 2 — Pain Points** (`bg-colorLinenRuffle`)
```
H2: The Problems We Solve for Law Firms
3 cards:
H3: Client intake is still manual — forms, emails, chasing documents
H3: Lawyers spend hours on work AI could handle in minutes
H3: Off-the-shelf practice management software never quite fits
```

**Section 3 — What We Build**
```
H2: What We Build for Law Firms
6 cards (icon + H3 + <p>):
H3: Client Intake Portals
<p>: Automate onboarding from first enquiry to signed retainer

H3: AI Document Tools
<p>: Summarise, review and draft documents with AI

H3: Case Management Systems
<p>: Custom workflows built around how your firm actually works

H3: Client Portals
<p>: Secure document sharing and communication with clients

H3: Time & Billing Automation
<p>: Reduce admin time, improve invoice accuracy

H3: Contract Management
<p>: Track, version and manage contracts with AI assistance
```

**Section 4 — Services**
```
H2: Our Services for Law Firms
4 cards:
- Practical AI Pilot → /services/practical-ai
- Web App Design → /services/web-app-design
- Custom MVP Development → /services/custom-mvp-development
- No-Code Development → /services/no-code-development
```

**Section 5 — AI Section** (`bg-colorLinenRuffle`)
```
H2: Why UK Law Firms Are Investing in AI Tools Now
<p>: AI is transforming legal work. Firms that build custom AI tools — rather than waiting for off-the-shelf solutions — are winning on speed, accuracy, and client experience. We help UK law firms identify the highest-ROI AI use cases and build them in weeks, not months.
Link: "See our Practical AI Pilot service →" → /services/practical-ai
```

**Section 6 — CTA** (`bg-black text-white`)
```
H2: Let's Talk About Your Firm's Software
CTA: "Book a 30-Minute Call" → /contact
Secondary: "See Our Work" → /portfolio
```

---

### 3.3 /solutions/real-estate

**Metadata:**
```
title: Software Development for UK Estate Agents | Devibi
description: We build custom CRMs, property portals, client apps and AI lead automation for UK estate agents and property firms. UK-registered development agency.
canonical: https://www.devibi.com/solutions/real-estate
og:image: /og/real-estate.jpg
```

**Page sections in order:**

**Section 1 — Hero**
```
H1: Custom Software for UK Estate Agents and Property Firms
<p>: CRMs, property portals, client apps and AI automation — built for how the UK property market actually works.
CTA: "Discuss Your Project" → /contact
Secondary: "See Our Work" → /portfolio
```

**Section 2 — Pain Points** (`bg-colorLinenRuffle`)
```
H2: Problems We Hear From Property Firms
3 cards:
H3: Your CRM doesn't match your workflow — you're paying for features you don't use
H3: Lead follow-up is falling through the cracks
H3: You want a property portal or agent app but don't know where to start
```

**Section 3 — What We Build**
```
H2: What We Build for Property Businesses
6 cards:
H3: Estate Agent CRMs — Built around your workflow, not a generic template
H3: Property Listing Platforms — Custom portals for residential, commercial or lettings
H3: Client & Investor Portals — Secure login, document sharing, deal progress tracking
H3: AI Lead Automation — Automatically score, route and follow up with enquiries
H3: Agent Mobile Apps — Property details, viewings, and client comms on mobile
H3: Property Management Tools — Maintenance tracking, tenant portals, rent collection
```

**Section 4 — Services**
```
H2: Our Services for Property Firms
4 cards:
- Web Development → /services/web-development
- Mobile App Development → /services/mobile-app-development
- Web App Design → /services/web-app-design
- Practical AI Pilot → /services/practical-ai
```

**Section 5 — CTA** (`bg-black text-white`)
```
H2: Got a Property Software Project in Mind?
CTA: "Start a Conversation" → /contact
Secondary: "See Pricing" → /pricing
```

---

### 3.4 /solutions/accounting-firms

**Metadata:**
```
title: Software & AI Automation for UK Accounting Firms | Devibi
description: We build AI-powered tools for UK accounting firms — client portals, invoice automation, workflow tools and custom reporting. UK-registered agency.
canonical: https://www.devibi.com/solutions/accounting-firms
og:image: /og/accounting-firms.jpg
```

**Page sections in order:**

**Section 1 — Hero**
```
H1: AI Automation Tools for UK Accounting and Finance Firms
<p>: We help UK accountants automate the repetitive work — so your team focuses on clients, not data entry. UK-registered. Senior team. Fixed-price AI pilots.
CTA: "Start With an AI Pilot" → /contact
Secondary: "See Our Work" → /portfolio
```

**Section 2 — Pain Points** (`bg-colorLinenRuffle`)
```
H2: Does This Sound Like Your Firm?
3 cards:
H3: Your team spends hours on manual data entry that AI could handle
H3: Client reporting is time-consuming and inconsistent
H3: You have no client portal — everything goes through email
```

**Section 3 — What We Build**
```
H2: What We Build for Accounting Firms
6 cards:
H3: Client Portals — Secure document exchange, e-signatures, and status updates
H3: AI Invoice Processing — Extract, categorise and reconcile invoices automatically
H3: Automated Client Reporting — Generate branded reports from your data in minutes
H3: Workflow Automation — Automate recurring tasks, reminders and approvals
H3: Custom Bookkeeping Tools — Integrated with Xero and QuickBooks
H3: Compliance Tracking — Deadline management, document checklists, audit trails
```

**Section 4 — Services**
```
H2: Our Services for Accounting Firms
4 cards:
- Practical AI Pilot → /services/practical-ai
- Web App Design → /services/web-app-design
- No-Code Development → /services/no-code-development
- Custom MVP Development → /services/custom-mvp-development
```

**Section 5 — AI Section** (`bg-colorLinenRuffle`)
```
H2: Why UK Accountants Are Investing in AI in 2026
<p>: The firms that thrive over the next five years will use AI to do more with the same headcount. We help UK accounting practices identify the highest-ROI automation opportunities and build them — without needing an in-house tech team.
Link: "Explore our Practical AI Pilot →" → /services/practical-ai
```

**Section 6 — CTA** (`bg-black text-white`)
```
H2: Let's Automate the Work That's Slowing You Down
CTA: "Book a Free AI Discovery Call" → /contact
Secondary: "See Pricing" → /pricing
```

---

## PHASE 4: Homepage Updates

### 4.1 Update Meta
```
title: AI-Powered Software Development Agency UK | Devibi
description: Devibi is a UK-registered software development agency building AI-powered custom software for SaaS founders, law firms, estate agents and accounting firms.
canonical: https://www.devibi.com/
```

### 4.2 Update Hero H1
```
H1: We Build AI-Powered Software for UK Businesses
<p>: From B2B SaaS founders to law firms and estate agents — we design and build custom software that drives real business results. UK-registered. Senior team. Fixed-price sprints.
```

### 4.3 Add "Who We Work With" Section
Add after hero, before or after client logos. Section code:
```jsx
<section aria-labelledby="who-we-help-heading" className="bg-colorLinenRuffle">
  <div className="global-container mx-auto px-4 py-20 lg:py-32">
    <h2 id="who-we-help-heading" className="font-raleway text-[40px] font-bold mb-4">
      Who We Work With
    </h2>
    <p className="font-dmSans text-[18px] text-colorCodGray mb-12 max-w-2xl">
      We specialise in four areas. If you're in one of them, we know your problems well.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* 4 cards — use card pattern from design system */}
      {/* Each: icon, H3 title, <p> description, "Learn more" link */}
    </div>
  </div>
</section>
```

Cards content:
```
Card 1: For SaaS Founders
H3 (inside card): For SaaS Founders
<p>: Build, validate and grow your B2B SaaS product with a senior team obsessed with user activation.
Link: "Learn more" → /solutions/saas-founders (with sr-only " about our SaaS services")

Card 2: For Law Firms
H3: For Law Firms
<p>: AI client intake tools, document automation, case management and client portals.
Link: "Learn more" → /solutions/law-firms

Card 3: For Estate Agents
H3: For Estate Agents
<p>: Custom CRMs, property portals, agent apps and AI lead automation for UK property firms.
Link: "Learn more" → /solutions/real-estate

Card 4: For Accounting Firms
H3: For Accounting Firms
<p>: AI automation, client portals and workflow tools that free your team from repetitive tasks.
Link: "Learn more" → /solutions/accounting-firms
```

---

## PHASE 5: About Page Updates

### 5.1 Fix H1
Change from `"About Us"` to:
```
H1: About Devibi — UK Software Development Agency
```

### 5.2 Update Meta
```
title: About Devibi — UK Software Development Agency
description: Meet the team behind Devibi. A UK-registered, senior-only software development agency helping SaaS founders and professional service firms build AI-powered software.
canonical: https://www.devibi.com/about
```

### 5.3 Add Real Leadership Content
Replace any fake team references. Add:
```
H2: Who We Are
[2-3 paragraphs: founding story, why it exists, what we believe]

H2: How We Work
[Description of remote-first, senior-only approach, UK registration, weekly demos, transparent process]
```
