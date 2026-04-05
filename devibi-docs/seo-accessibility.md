# Devibi SEO, Semantic HTML, Accessibility & Schema Reference
# Apply rules from this file to every page — existing and new

---

## SEMANTIC HTML RULES
## Every page and component must follow these

### Required Page Structure
Every page must follow this exact semantic wrapper order:
```html
<header>          ← site navigation (shared component)
<main>            ← all page-specific content goes here
  <section>       ← each distinct content block
  <section>
  ...
</main>
<footer>          ← site footer (shared component)
```

Never put page content outside `<main>`. Never nest `<main>` inside `<section>`.

### Heading Hierarchy Rules

**Rule 1: One H1 per page, always.**
The H1 must contain the primary keyword for that page. It must be the first heading on the page.

**Rule 2: Never skip levels.**
```
✅ H1 → H2 → H3
❌ H1 → H3 (skipped H2)
❌ H2 → H1 (reversed)
❌ H1 → H1 (duplicate)
```

**Rule 3: H1 is for the page title. H2 is for major sections. H3 is for sub-items within a section.**
```jsx
// Correct structure for a Solutions page
<h1>AI-Powered Software for UK Law Firms</h1>        // page title — H1
<h2>The Problems We Solve</h2>                        // section — H2
  <h3>Manual client intake slows your team</h3>       // sub-item — H3
<h2>What We Build</h2>                                // section — H2
  <h3>Client intake portals</h3>                      // sub-item — H3
<h2>Our Services</h2>                                 // section — H2
<h2>Ready to Get Started?</h2>                        // CTA section — H2
```

**Rule 4: Stat callouts and metric blocks are NOT headings.**
```jsx
// Wrong — stats misused as H3
<h3>98%</h3>  // ❌

// Correct — stats as styled paragraphs
<p className="font-raleway text-[80px] font-bold" aria-label="98 percent client satisfaction">98%</p>
<p className="font-dmSans text-[15px]">Client satisfaction</p>
```

**Rule 5: Process step numbers are NOT headings.**
```jsx
// Wrong
<h3>01</h3>  // ❌

// Correct
<span className="font-raleway text-[48px] font-bold text-colorOrangyRed" aria-hidden="true">01</span>
<h3 className="font-raleway text-[22px] font-bold">Discovery</h3>
```

**Known violations to fix on existing pages:**
- `/services/mvp-sprint` — stat blocks ("98%", "10 Weeks") incorrectly use heading tags
- `/blogs/mvp-go-to-market-strategy` — H1 text is repeated as H2 (remove the duplicate H2)
- `/blogs/mvp-go-to-market-strategy` — main content sections use H3 when they should use H2 (the article has no H2 sections — fix to H1 → H2 → H3)
- All service pages — audit process step numbers for heading misuse

### Semantic Element Rules

**Use `<section>` for distinct content blocks with a heading:**
```jsx
<section aria-labelledby="problems-heading">
  <h2 id="problems-heading">The Problems We Solve</h2>
  ...
</section>
```

**Use `<article>` for self-contained content (blog posts, case study cards):**
```jsx
<article className="rounded-[20px] bg-white p-8">
  <h3>Case Study Title</h3>
  ...
</article>
```

**Use `<nav>` only for navigation blocks:**
```jsx
<nav aria-label="Breadcrumb">...</nav>
<nav aria-label="Main navigation">...</nav>
<nav aria-label="Footer navigation">...</nav>
```

**Use `<ul>` / `<li>` for lists of items (service features, process steps, etc.):**
```jsx
<ul className="space-y-4">
  <li className="flex items-start gap-3">
    <span aria-hidden="true">{icon}</span>
    <span>Feature description</span>
  </li>
</ul>
```

**Use `<button>` for interactive controls, `<a>` for navigation:**
```jsx
// Expand/collapse FAQ — use button
<button
  aria-expanded={isOpen}
  aria-controls="faq-answer-1"
  className="..."
>
  Question text
</button>
<div id="faq-answer-1" hidden={!isOpen}>
  Answer text
</div>

// Video play — use button, not div
<button aria-label="Play project walkthrough video" className="...">
  {playIcon}
</button>
```

---

## ACCESSIBILITY REQUIREMENTS
## Apply to all existing and new components

### ARIA Labels

Every interactive element that doesn't have visible text must have an `aria-label`:
```jsx
// Icon-only buttons
<button aria-label="Close menu">{closeIcon}</button>
<button aria-label="Open navigation menu">{menuIcon}</button>

// Icon links
<a href="https://linkedin.com/..." aria-label="Devibi on LinkedIn" target="_blank" rel="noopener noreferrer">
  {linkedinIcon}
</a>
```

### FAQ Accordion Fix
The existing FAQ accordion uses `+` symbols without proper ARIA controls. Fix to:
```jsx
<div className="faq-item border-b border-colorCodGray/20">
  <button
    className="w-full flex justify-between items-center py-5 font-raleway text-[18px] font-semibold text-left"
    aria-expanded={isOpen}
    aria-controls={`faq-${index}`}
    onClick={() => setIsOpen(!isOpen)}
  >
    <span>{question}</span>
    <span aria-hidden="true" className={`transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
  </button>
  <div
    id={`faq-${index}`}
    role="region"
    hidden={!isOpen}
    className="pb-5 font-dmSans text-[15px] text-colorCodGray"
  >
    {answer}
  </div>
</div>
```

### Keyboard Navigation
All interactive elements must be reachable and operable via keyboard. Ensure:
```jsx
// Visible focus ring on all interactive elements
className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-2"
```

### Colour Contrast
- Black text on white background ✅ (passes AAA)
- White text on `colorOrangyRed` — verify contrast ratio ≥ 4.5:1
- `colorCodGray` text on white — verify contrast ratio ≥ 4.5:1
- Never use light grey text on white backgrounds for body content

### Screen Reader Text
Use `sr-only` for text that provides context to screen readers but should not be visible:
```jsx
<a href="/solutions/law-firms">
  Learn more
  <span className="sr-only"> about our services for law firms</span>
</a>
```

### Image Alt Text Rules
- **Informative images:** Describe what the image shows and why it's there
  - ✅ `"Development team presenting weekly MVP demo to founders"`
  - ❌ `"image"`, `"photo"`, `""` (empty on informative images)
- **Decorative images:** Use empty alt with `role="presentation"`
  - `<Image alt="" role="presentation" ...>`
- **Icons used as decoration:** `aria-hidden="true"` on the SVG
- **Never:** Use filename as alt text (`"hero-image-v2.jpg"`)

---

## SEO RULES
## Apply to every page — existing and new

### Title Tag Standard
Format: `[Primary Keyword — Page Topic] | Devibi`

Rules:
- 50–60 characters maximum (count them)
- Primary keyword first, brand last
- One separator only: `|`
- Brand appears exactly once: `Devibi`
- No `— Devibi` after `| Devibi` (double-branding bug on current site)

```
✅ "SaaS MVP Development Agency UK | Devibi"            (44 chars)
✅ "Software for UK Law Firms | Devibi"                  (36 chars)
✅ "AI Automation for UK Accountants | Devibi"            (42 chars)
❌ "About - Expert B2B SaaS Development Team | Devibi — Devibi"  (duplicate brand)
❌ "Devibi - Software Agency"                             (brand first, no keyword)
```

### Meta Description Standard
- 150–160 characters maximum
- Include primary keyword naturally
- Clear value proposition
- End with implied or explicit call to action
- Unique per page — never duplicate

```
✅ "We build AI-powered custom software for UK law firms — client portals, intake automation and document AI tools. UK-registered agency. Book a free call."
❌ "Devibi is a software agency that makes software for businesses in the UK and other places." (generic, no keyword)
```

### Canonical Tags
Every page must have a self-referencing canonical pointing to the `https://www.` version:
```html
<link rel="canonical" href="https://www.devibi.com/[exact-path]" />
```

In Next.js, set via metadata:
```tsx
export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.devibi.com/solutions/law-firms',
  },
}
```

### Open Graph Tags
Every page must have full OG tags. Blog posts and portfolio pages must include `og:image`.

```tsx
export const metadata: Metadata = {
  title: 'Software for UK Law Firms | Devibi',
  description: 'We build AI-powered legal software...',
  alternates: {
    canonical: 'https://www.devibi.com/solutions/law-firms',
  },
  openGraph: {
    title: 'Software for UK Law Firms | Devibi',
    description: 'We build AI-powered legal software...',
    url: 'https://www.devibi.com/solutions/law-firms',
    siteName: 'Devibi',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://www.devibi.com/og/law-firms.jpg',
        width: 1200,
        height: 630,
        alt: 'Devibi — Software Development for UK Law Firms',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software for UK Law Firms | Devibi',
    description: 'We build AI-powered legal software...',
    images: ['https://www.devibi.com/og/law-firms.jpg'],
  },
}
```

Create OG images (1200×630px) for all new pages. Store at `/public/og/[page-slug].jpg`.

### URL Rules
- Always lowercase: `/solutions/law-firms` not `/Solutions/LawFirms`
- Hyphens not underscores: `/law-firms` not `/law_firms`
- No trailing slash inconsistency — pick one and enforce across all pages
- No dates in blog URLs: `/blogs/mvp-guide` not `/blogs/2025/08/mvp-guide`

**Critical: The existing blog URL pattern is `/blogs/[slug]` (not `/blog/`).**
All internal links to blog posts must use `/blogs/` as the base path. All new blog category pages must be at `/blogs/category/[slug]` not `/blog/category/[slug]`.

### Heading SEO Rules
- H1 must contain the primary target keyword
- H1 must appear above the fold (within first screenful of content)
- H2s should contain secondary/related keywords naturally — not stuffed
- First paragraph of page content must contain the primary keyword within the first 100 words

### Image SEO
- All images must have descriptive, keyword-relevant alt text
- File names should be descriptive: `law-firm-client-portal-screenshot.webp` not `img-001.webp`
- Use Next.js `<Image>` for automatic WebP conversion and lazy loading
- Hero images must have `priority` prop to avoid LCP penalty:
```jsx
<Image src="..." alt="..." priority />  // above-the-fold images only
```

### Internal Linking Rules
- Minimum 3 internal links per page (not counting nav/footer)
- Anchor text must be descriptive — never "click here", "read more", or "learn more" alone
- Add context to generic anchors with `sr-only` text:
```jsx
<a href="/solutions/law-firms">
  Learn more<span className="sr-only"> about our software for law firms</span>
</a>
```
- Every new page must be linked from at least one other existing page before going live
- No orphan pages

### robots.txt (replace existing file entirely)
```
User-agent: *
Allow: /

Disallow: /api/
Disallow: /admin/
Disallow: /drafts/
Disallow: /private/
Disallow: /login
Disallow: /signup
Disallow: /reset-password
Disallow: /404
Disallow: /500
Disallow: /search

Sitemap: https://www.devibi.com/sitemap.xml
```

Changes from current:
- Removed `Host:` directive (Yandex-only, Google ignores it)
- Removed `Disallow: /team` (contradicts sitemap inclusion)

---

## SCHEMA MARKUP REFERENCE
## Use JSON-LD via `<script type="application/ld+json">` or Next.js metadata

### Global Schema (homepage only)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Devibi",
  "url": "https://www.devibi.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.devibi.com/logo.png"
  },
  "description": "UK-registered software development agency building AI-powered custom software for SaaS founders, law firms, estate agents and accounting firms.",
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Northern Ireland",
    "addressCountry": "GB"
  },
  "areaServed": "GB",
  "sameAs": [
    "https://www.linkedin.com/company/devibi"
  ]
}
```

### Service Pages Schema
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "[Service Name]",
  "description": "[Meta description text]",
  "provider": {
    "@type": "Organization",
    "name": "Devibi",
    "url": "https://www.devibi.com"
  },
  "areaServed": {
    "@type": "Country",
    "name": "United Kingdom"
  },
  "serviceType": "Software Development"
}
```

### Solutions Pages Schema
Same as Service Pages schema — use `@type: Service` with the solution name.

### Blog Post Schema
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "[Post Title — must match H1 exactly]",
  "description": "[Meta description]",
  "datePublished": "[YYYY-MM-DD]",
  "dateModified": "[YYYY-MM-DD]",
  "author": {
    "@type": "Person",
    "name": "[Real author name]",
    "url": "https://www.devibi.com/about"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Devibi",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.devibi.com/logo.png"
    }
  },
  "image": "https://www.devibi.com/og/[post-slug].jpg",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.devibi.com/blogs/[slug]"
  }
}
```

### BreadcrumbList Schema (every interior page)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.devibi.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "[Section Label]",
      "item": "https://www.devibi.com/[section]"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "[Page Title]",
      "item": "https://www.devibi.com/[section]/[page]"
    }
  ]
}
```

### FAQ Schema (pages with FAQ sections)
Existing service pages already have this — preserve it. Add to all new pages that include FAQ sections:
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[Question text]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Answer text]"
      }
    }
  ]
}
```
