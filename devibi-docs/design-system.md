# Devibi Design System Reference
# Read this before writing any JSX/TSX

This file contains the complete design system for devibi.com, including design tokens, component standards, consistency audit findings, and the design consistency checklist.

---

## DESIGN SYSTEM REFERENCE
## Read this before writing any JSX/TSX

The site uses Tailwind CSS with custom design tokens defined in `tailwind.config`. You MUST use these tokens — never hardcode hex values or use arbitrary Tailwind colours not in the system.

### Colour Tokens
```
colorOrangyRed      → primary accent colour (CTAs, hover states, highlights)
colorLinenRuffle    → light background sections
colorCodGray        → borders, secondary text, dark backgrounds
Black               → primary dark backgrounds, body text
White               → text on dark backgrounds, card backgrounds
```

Usage examples:
```jsx
// CTA button — correct
<button className="bg-black text-white hover:bg-colorOrangyRed border-2 border-black rounded-[50px] py-4 px-8">

// Section background — correct
<section className="bg-colorLinenRuffle">

// Never do this
<button style={{ backgroundColor: '#FF4500' }}>  // ❌ hardcoded hex
<div className="bg-orange-500">                   // ❌ default Tailwind colour not in system
```

### Typography
```
font-raleway   → all headings (H1–H4)
font-dmSans    → body text, paragraphs, captions
```

Every heading must use `font-raleway`. Every paragraph/body text must use `font-dmSans`.

```jsx
// Correct
<h1 className="font-raleway text-[56px] font-bold">...</h1>
<p className="font-dmSans text-[16px]">...</p>

// Wrong
<h1 className="font-sans">...</h1>  // ❌ wrong font
```

### Font Size Scale
Match this scale — do not introduce new arbitrary sizes:
```
Display:    text-[80px] to text-[120px]  → hero headlines only
H1:         text-[48px] to text-[64px]
H2:         text-[32px] to text-[48px]
H3:         text-[22px] to text-[28px]
H4:         text-[18px] to text-[22px]
Body large: text-[18px]
Body:       text-[16px]
Small:      text-[14px] to text-[15px]
Caption:    text-[13px]
```

### Spacing Scale
Use Tailwind spacing utilities. Common patterns on this site:
```
Section padding:    py-20 lg:py-32 xl:py-40
Container padding:  px-4 md:px-8 lg:px-12
Card padding:       p-6 lg:p-8 xl:p-10
Gap between cards:  gap-6 lg:gap-8
```

### Layout Containers
```jsx
// Standard page width container — always use this
<div className="global-container mx-auto px-4">

// Full-width section with contained content
<section className="bg-colorLinenRuffle">
  <div className="global-container mx-auto px-4 py-20">
    ...
  </div>
</section>
```

### Button Patterns
Three button variants exist. Use exactly these — do not invent new ones:

```jsx
// Primary CTA (filled black, orange hover)
<a href="/contact" className="button rounded-[50px] border-2 border-black bg-black text-white hover:bg-colorOrangyRed hover:border-colorOrangyRed py-4 px-8 font-dmSans">
  Start a Project
</a>

// Secondary CTA (outlined)
<a href="/portfolio" className="button rounded-[50px] border-2 border-black bg-transparent text-black hover:bg-black hover:text-white py-4 px-8 font-dmSans">
  See Our Work
</a>

// Ghost/text link with arrow
<a href="/solutions/law-firms" className="font-dmSans text-[15px] font-medium hover:text-colorOrangyRed inline-flex items-center gap-2">
  Learn more →
</a>
```

### Card Pattern
```jsx
<div className="rounded-[20px] bg-white p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow">
  {/* icon */}
  <div className="mb-4">{icon}</div>
  {/* title */}
  <h3 className="font-raleway text-[22px] font-bold mb-2">{title}</h3>
  {/* body */}
  <p className="font-dmSans text-[15px] text-colorCodGray">{body}</p>
</div>
```

### Animation Classes
The site uses the JOS (JavaScript on Scroll) library. Apply these to elements that should animate in on scroll:
```jsx
<div className="jos" data-jos-animation="fade-up" data-jos-delay="0.1">
```

Standard animations in use: `fade-up`, `slide-from-bottom`, `flip`
Delay increment: `0.1` between sibling elements in a grid

Do not add animation to above-the-fold hero content — it should render immediately.

### Grid Patterns
```jsx
// 3-column cards grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

// 2-column grid (image + text alternating)
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

// 4-column footer grid
<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
```

### Image Handling
All images must use the Next.js `<Image>` component, never `<img>`:
```jsx
import Image from 'next/image'

<Image
  src="/images/[filename].jpg"
  alt="[Descriptive alt text — see alt text rules below]"
  width={800}
  height={600}
  className="rounded-[20px] w-full h-auto"
/>
```

Preferred formats: WebP for photos, SVG for icons and illustrations. Never use PNG for photographs.

---

---

## DESIGN CONSISTENCY AUDIT
## Inconsistencies found across existing pages — fix ALL of these

### Inconsistency 1 — Dark Background Not Standardised
**Found:** Three different dark backgrounds in use across the site:
- `bg-black` (homepage CTA sections)
- `bg-[#0B0B0B]` (about page principles section)
- `bg-[#121212]` (about page contact CTA)

**Fix:** Use ONE dark background token everywhere. Standardise to `bg-black` across all dark sections. Replace every instance of `bg-[#0B0B0B]` and `bg-[#121212]` with `bg-black`.

```bash
# Find all instances to fix
grep -rn "bg-\[#0B0B0B\]\|bg-\[#121212\]\|bg-\[#111\]\|bg-\[#0f0f0f\]" --include="*.tsx" .
```

---

### Inconsistency 2 — Section Background Alternation Pattern Broken
**Found:**
- Homepage and service pages: alternate between `bg-white` / `bg-colorLinenRuffle` / `bg-black`
- Portfolio/case study pages: all light, no alternation — flat sections with no visual rhythm
- About page: has dark sections but in different positions than homepage pattern

**Fix:** Every page must follow the **Section Rhythm System** defined below. No page should have 3+ consecutive sections with the same background.

---

### Inconsistency 3 — Heading Sizes Inconsistent Across Pages
**Found:**
- Portfolio page (`/portfolio/fractal-pay`): uses `text-[64px]` for secondary section headings (H2) — same size as H1 on other pages
- Pricing page: uses H4 for price labels (`From $10k`)
- Service pages: stat blocks (`98%`, `10 Weeks`) incorrectly tagged as H3

**Fix:** Apply the Typography Hierarchy System defined below. No H2 should be the same size as the H1. Price labels are `<p>` not `<h4>`. Stats are `<p>` not `<h3>`.

---

### Inconsistency 4 — Card Border Radius Inconsistent
**Found:**
- Portfolio cards: `rounded-[18px]` to `rounded-[22px]` (mixed)
- Homepage service cards: `rounded-[20px]`
- Buttons: `rounded-[50px]`
- Images in portfolio: `rounded-[16px]` to `rounded-[22px]` (mixed)

**Fix:** Standardise to the Border Radius Scale below. Cards always `rounded-[20px]`. Images always `rounded-[16px]`. Buttons always `rounded-[50px]`.

---

### Inconsistency 5 — Card Shadow/Border Inconsistent
**Found:**
- Portfolio cards: `ring-1 ring-black/10` (ring border, no shadow)
- About page cards: `hover:-translate-y-1` (elevation on hover, no ring)
- Service page cards: neither ring nor shadow — plain white background

**Fix:** All cards use the standard card pattern: `ring-1 ring-black/10` at rest, `shadow-md` on hover. See Card Component Standard below.

---

### Inconsistency 6 — Pricing Displays USD, Site Targets UK
**Found:** Pricing page shows `From $10k` and `From $50k` — US dollars on a UK-targeted site.

**Fix:** Replace all pricing currency symbols with GBP:
- `From $10k` → `From £8k`
- `From $50k` → `From £40k`

Also update any pricing mentioned in service page copy. Use GBP (£) everywhere.

---

### Inconsistency 7 — Line Height Not Standardised
**Found:**
- Portfolio body text: `1.7` line-height
- Other pages: not explicitly set (relies on Tailwind default `1.5`)

**Fix:** All body text uses `leading-[1.7]`. All headings use `leading-tight` (1.1–1.2). Apply globally via base styles in `globals.css`:
```css
p, li, td {
  line-height: 1.7;
}
h1, h2, h3, h4 {
  line-height: 1.15;
}
```

---

### Inconsistency 8 — Hover Animation Not Consistent on Cards
**Found:**
- About page: `hover:-translate-y-1` (1px lift)
- Portfolio: upscale animation on gallery images
- Service cards: no hover state

**Fix:** All interactive cards use `hover:-translate-y-2` (2px lift) + `transition-transform duration-300`. See Card Component Standard.

---

### Inconsistency 9 — Pricing Page Max-Width Narrower Than Other Pages
**Found:** Pricing page uses `max-w-[954px]` while all other pages use `global-container` (wider).

**Fix:** Remove the custom `max-w-[954px]` constraint on pricing page. Use `global-container` like every other page. The pricing cards can have their own internal max-width but the page wrapper must be consistent.

---

### Inconsistency 10 — Image Aspect Ratios Inconsistent in Portfolio
**Found:** Portfolio hero images don't have declared aspect ratios, causing potential CLS (Cumulative Layout Shift) on load.

**Fix:** All images must declare `width` and `height` props on Next.js `<Image>` OR use an aspect-ratio wrapper:
```jsx
<div className="aspect-[16/9] relative overflow-hidden rounded-[16px]">
  <Image src="..." alt="..." fill className="object-cover" />
</div>
```

---

### Inconsistency 11 — CTA Section Designs Vary Per Page
**Found:**
- Homepage final CTA: dark background, large heading, two buttons
- Service pages: plain white CTA section with different heading sizes
- Portfolio: no dedicated CTA section on some case studies
- About page: two-column CTA with dark background (different layout to homepage)

**Fix:** Use the standardised **CTA Section Component** defined below. Every page ends with the same CTA section pattern — only the headline and button labels change.

---

### Inconsistency 12 — Section Heading Alignment Mixed
**Found:** Some section headings are centred, others are left-aligned, with no consistent rule for when to use each.

**Fix:**
- **Centre-aligned headings:** Hero sections, testimonial sections, CTA sections, stat sections
- **Left-aligned headings:** Feature/service lists, "what we do" grids, process steps, FAQ
- Never mix alignment within the same section

---

## DESIGN SYSTEM — STANDARDS
## The single source of truth for all visual decisions

### Section Rhythm System

Every page must alternate section backgrounds in this repeating pattern. Never place two identical backgrounds consecutively.

```
PATTERN A (most pages):
Section 1: bg-white          ← hero / intro
Section 2: bg-colorLinenRuffle  ← pain points / features
Section 3: bg-white          ← services / case studies
Section 4: bg-colorLinenRuffle  ← process / stats
Section 5: bg-white          ← testimonials
Section 6: bg-black          ← final CTA (always black)

PATTERN B (pages with fewer sections):
Section 1: bg-white
Section 2: bg-colorLinenRuffle
Section 3: bg-white
Section 4: bg-black          ← final CTA
```

Rules:
- The **final section of every page** is always `bg-black` with white text
- `bg-colorLinenRuffle` is for mid-page, never first or last
- Never use `bg-[#0B0B0B]`, `bg-[#121212]`, or any other dark variant — only `bg-black`
- Minimum of 3 sections per page (hero + content + CTA)

---

### Typography Hierarchy System

Exact responsive sizes for every heading level. Use these — no deviation.

```tsx
// H1 — Page title (one per page)
<h1 className="font-raleway font-bold leading-tight
  text-[36px] sm:text-[44px] md:text-[52px] lg:text-[60px] xl:text-[68px]">

// H2 — Section headings
<h2 className="font-raleway font-bold leading-tight
  text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px]">

// H3 — Sub-section / card headings
<h3 className="font-raleway font-semibold leading-snug
  text-[20px] sm:text-[22px] md:text-[24px]">

// H4 — Small labels within components
<h4 className="font-raleway font-semibold
  text-[16px] sm:text-[18px]">

// Body large — intros, subheadings below H1/H2
<p className="font-dmSans text-[18px] leading-[1.7] text-colorCodGray">

// Body — standard paragraphs
<p className="font-dmSans text-[16px] leading-[1.7]">

// Small — captions, labels, meta
<p className="font-dmSans text-[14px] leading-[1.6] text-colorCodGray">

// Stat display — large numbers (NOT heading tags)
<p className="font-raleway font-bold leading-none
  text-[56px] sm:text-[64px] lg:text-[80px] xl:text-[96px] text-colorOrangyRed">
```

**Section subtitles** (paragraph under H2):
```tsx
<p className="font-dmSans text-[18px] leading-[1.7] text-colorCodGray max-w-2xl mt-4 mb-10 lg:mb-14">
  [Subtitle text]
</p>
```

On dark (`bg-black`) sections, replace `text-colorCodGray` with `text-white/70`.

---

### Border Radius Scale

```
Buttons:        rounded-[50px]   — always, no exceptions
Cards:          rounded-[20px]   — all card containers
Images:         rounded-[16px]   — all images
Tags/badges:    rounded-[6px]    — small pill labels
Input fields:   rounded-[10px]   — form elements
Modals/sheets:  rounded-[24px]   — overlay containers
```

---

### Spacing System

Section vertical padding (responsive):
```tsx
// Standard section
className="py-16 md:py-24 lg:py-32"

// Hero section (taller)
className="py-20 md:py-28 lg:py-36 xl:py-40"

// CTA section (standard)
className="py-16 md:py-24 lg:py-32"

// Tight section (stats bar, logos strip)
className="py-10 md:py-14 lg:py-16"
```

Inner component spacing:
```
Heading → subtitle gap:   mt-4 mb-10 lg:mb-14
Subtitle → grid gap:      (subtitle includes mb-10)
Grid card gap:            gap-6 lg:gap-8
Section heading margin:   mb-3 (to subtitle) or mb-10 (direct to grid)
Card inner padding:       p-6 lg:p-8
Icon → heading gap:       mb-3
Heading → body gap:       mb-2
Body → link gap:          mt-4
```

---

### Card Component Standard

Three card variants. Use the right one for each context.

**Variant A — Feature Card** (services, what-we-build grids)
```tsx
<div className="
  bg-white rounded-[20px] p-6 lg:p-8
  ring-1 ring-black/10
  hover:-translate-y-2 hover:shadow-lg
  transition-all duration-300
  flex flex-col gap-3
">
  {/* Icon */}
  <div className="w-10 h-10 text-colorOrangyRed" aria-hidden="true">
    {icon}
  </div>
  {/* Title */}
  <h3 className="font-raleway font-semibold text-[22px] leading-snug">
    {title}
  </h3>
  {/* Body */}
  <p className="font-dmSans text-[15px] leading-[1.7] text-colorCodGray">
    {body}
  </p>
</div>
```

**Variant B — Pain Point Card** (problem sections — dark style)
```tsx
<div className="
  bg-colorLinenRuffle rounded-[20px] p-6 lg:p-8
  border border-black/8
  hover:-translate-y-2
  transition-transform duration-300
">
  {/* Number or icon */}
  <span className="font-raleway font-bold text-[48px] leading-none text-colorOrangyRed/20" aria-hidden="true">
    {String(index + 1).padStart(2, '0')}
  </span>
  <h3 className="font-raleway font-semibold text-[20px] mt-3 mb-2">
    {title}
  </h3>
  <p className="font-dmSans text-[15px] leading-[1.7] text-colorCodGray">
    {body}
  </p>
</div>
```

**Variant C — Case Study / Portfolio Card** (work showcase)
```tsx
<article className="
  bg-white rounded-[20px]
  ring-1 ring-black/10
  overflow-hidden
  hover:-translate-y-2 hover:shadow-lg
  transition-all duration-300
  group
">
  {/* Image */}
  <div className="aspect-[16/9] relative overflow-hidden">
    <Image
      src={image}
      alt={imageAlt}
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-500"
    />
  </div>
  {/* Content */}
  <div className="p-6 lg:p-8">
    <p className="font-dmSans text-[13px] text-colorOrangyRed font-medium uppercase tracking-wider mb-2">
      {category}
    </p>
    <h3 className="font-raleway font-bold text-[22px] mb-2">{title}</h3>
    <p className="font-dmSans text-[15px] text-colorCodGray leading-[1.7] mb-4">{excerpt}</p>
    <a href={href} className="font-dmSans text-[14px] font-medium hover:text-colorOrangyRed inline-flex items-center gap-1 transition-colors">
      View case study →
    </a>
  </div>
</article>
```

---

### Stat Display Component Standard

Stats (metrics, numbers) must NEVER use heading tags. Use this exact pattern:

```tsx
// Stat grid (2 or 4 column)
<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
  {stats.map((stat, i) => (
    <div key={i} className="text-center jos" data-jos-animation="fade-up" data-jos-delay={String(i * 0.1)}>
      <p
        className="font-raleway font-bold leading-none text-[56px] lg:text-[72px] xl:text-[80px] text-colorOrangyRed"
        aria-label={stat.ariaLabel}
      >
        {stat.value}
      </p>
      <p className="font-dmSans text-[15px] text-colorCodGray mt-2">
        {stat.label}
      </p>
    </div>
  ))}
</div>
```

On dark sections, change `text-colorOrangyRed` to `text-white` and `text-colorCodGray` to `text-white/60`.

---

### Hero Section Standard

Every page hero follows this exact structure:

```tsx
<section className="bg-white pt-32 pb-16 md:pt-36 md:pb-20 lg:pt-40 lg:pb-24">
  <div className="global-container mx-auto px-4">

    {/* Breadcrumb — always present on interior pages */}
    <Breadcrumb items={[...]} />

    {/* Optional eyebrow label */}
    <p className="font-dmSans text-[13px] font-medium text-colorOrangyRed uppercase tracking-widest mb-4">
      {eyebrow}
    </p>

    {/* H1 */}
    <h1 className="font-raleway font-bold leading-tight
      text-[36px] sm:text-[44px] md:text-[52px] lg:text-[60px] xl:text-[68px]
      max-w-4xl mb-6">
      {title}
    </h1>

    {/* Subtitle */}
    <p className="font-dmSans text-[18px] leading-[1.7] text-colorCodGray max-w-2xl mb-10">
      {subtitle}
    </p>

    {/* CTA buttons */}
    <div className="flex flex-wrap gap-4">
      {/* Primary */}
      <a href="/contact"
        className="button rounded-[50px] border-2 border-black bg-black text-white
          hover:bg-colorOrangyRed hover:border-colorOrangyRed
          py-4 px-8 font-dmSans text-[15px] font-medium
          transition-all duration-300">
        {primaryCTA}
      </a>
      {/* Secondary */}
      <a href="/portfolio"
        className="button rounded-[50px] border-2 border-black bg-transparent text-black
          hover:bg-black hover:text-white
          py-4 px-8 font-dmSans text-[15px] font-medium
          transition-all duration-300">
        {secondaryCTA}
      </a>
    </div>

  </div>
</section>
```

---

### Section Header Standard

Used at the top of every non-hero section. Two alignment variants:

**Left-aligned** (feature grids, service lists, process steps):
```tsx
<div className="mb-10 lg:mb-14">
  <h2 className="font-raleway font-bold leading-tight
    text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px]
    mb-4">
    {heading}
  </h2>
  {subtitle && (
    <p className="font-dmSans text-[18px] leading-[1.7] text-colorCodGray max-w-2xl">
      {subtitle}
    </p>
  )}
</div>
```

**Centre-aligned** (hero, testimonials, stats, CTA sections):
```tsx
<div className="text-center mb-10 lg:mb-14 max-w-3xl mx-auto">
  <h2 className="font-raleway font-bold leading-tight
    text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px]
    mb-4">
    {heading}
  </h2>
  {subtitle && (
    <p className="font-dmSans text-[18px] leading-[1.7] text-colorCodGray">
      {subtitle}
    </p>
  )}
</div>
```

---

### CTA Section Standard

**The final section of every page** must use this exact component. Only `heading`, `body`, `primaryLabel`, `primaryHref`, `secondaryLabel`, `secondaryHref` change per page.

```tsx
interface CTASectionProps {
  heading: string
  body: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
}

export function CTASection({ heading, body, primaryLabel, primaryHref, secondaryLabel, secondaryHref }: CTASectionProps) {
  return (
    <section className="bg-black py-16 md:py-24 lg:py-32" aria-labelledby="cta-heading">
      <div className="global-container mx-auto px-4 text-center">
        <h2
          id="cta-heading"
          className="font-raleway font-bold leading-tight text-white
            text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px]
            max-w-3xl mx-auto mb-6"
        >
          {heading}
        </h2>
        <p className="font-dmSans text-[18px] leading-[1.7] text-white/70 max-w-xl mx-auto mb-10">
          {body}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={primaryHref}
            className="button rounded-[50px] border-2 border-white bg-white text-black
              hover:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white
              py-4 px-8 font-dmSans text-[15px] font-medium transition-all duration-300"
          >
            {primaryLabel}
          </a>
          {secondaryLabel && secondaryHref && (
            <a
              href={secondaryHref}
              className="button rounded-[50px] border-2 border-white/40 bg-transparent text-white
                hover:border-white
                py-4 px-8 font-dmSans text-[15px] font-medium transition-all duration-300"
            >
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
```

Usage on Solutions pages:
```tsx
// Law Firms CTA
<CTASection
  heading="Let's Talk About Your Firm's Software"
  body="Book a free 30-minute call. No sales pitch — just a conversation about your firm's needs."
  primaryLabel="Book a 30-Minute Call"
  primaryHref="/contact"
  secondaryLabel="See Our Work"
  secondaryHref="/portfolio"
/>

// Real Estate CTA
<CTASection
  heading="Got a Property Software Project in Mind?"
  body="Tell us what you're trying to build. We'll tell you how we'd approach it."
  primaryLabel="Start a Conversation"
  primaryHref="/contact"
  secondaryLabel="See Pricing"
  secondaryHref="/pricing"
/>

// Accounting CTA
<CTASection
  heading="Let's Automate the Work That's Slowing You Down"
  body="Start with a free AI Discovery Call — we'll identify your highest-ROI automation opportunity."
  primaryLabel="Book a Free AI Discovery Call"
  primaryHref="/contact"
  secondaryLabel="See Pricing"
  secondaryHref="/pricing"
/>

// SaaS Founders CTA
<CTASection
  heading="Ready to Build a Product Your Customers Love?"
  body="Fixed-price sprints. Weekly demos. A senior team obsessed with user activation."
  primaryLabel="Start a Project"
  primaryHref="/contact"
  secondaryLabel="See Pricing"
  secondaryHref="/pricing"
/>
```

---

### Process Steps Standard

Process/timeline sections must use `<ol>` with visually styled list items. Never use heading tags for step numbers.

```tsx
<section className="bg-colorLinenRuffle py-16 md:py-24 lg:py-32" aria-labelledby="process-heading">
  <div className="global-container mx-auto px-4">
    <div className="mb-10 lg:mb-14">
      <h2 id="process-heading" className="font-raleway font-bold leading-tight
        text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] mb-4">
        Our Process
      </h2>
    </div>

    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 list-none">
      {steps.map((step, i) => (
        <li key={i} className="relative jos" data-jos-animation="fade-up" data-jos-delay={String(i * 0.1)}>
          {/* Step number — styled span, NOT a heading */}
          <span
            className="font-raleway font-bold text-[64px] leading-none text-colorOrangyRed/15 select-none"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          {/* Step title — H3 */}
          <h3 className="font-raleway font-semibold text-[20px] mt-1 mb-2">
            {step.title}
          </h3>
          {/* Step body */}
          <p className="font-dmSans text-[15px] leading-[1.7] text-colorCodGray">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  </div>
</section>
```

---

### Testimonials Section Standard

```tsx
<section className="bg-white py-16 md:py-24 lg:py-32" aria-labelledby="testimonials-heading">
  <div className="global-container mx-auto px-4">
    <div className="text-center mb-10 lg:mb-14">
      <h2 id="testimonials-heading" className="font-raleway font-bold leading-tight
        text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px]">
        What Our Clients Say
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {testimonials.map((t, i) => (
        <figure
          key={i}
          className="bg-colorLinenRuffle rounded-[20px] p-6 lg:p-8 flex flex-col gap-4 jos"
          data-jos-animation="fade-up"
          data-jos-delay={String(i * 0.1)}
        >
          {/* Stars */}
          <div className="flex gap-1" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, s) => (
              <span key={s} aria-hidden="true" className="text-colorOrangyRed text-[16px]">★</span>
            ))}
          </div>
          {/* Quote */}
          <blockquote>
            <p className="font-dmSans text-[15px] leading-[1.7] text-colorCodGray">
              "{t.quote}"
            </p>
          </blockquote>
          {/* Author */}
          <figcaption className="flex items-center gap-3 mt-auto pt-4 border-t border-black/10">
            {t.avatar && (
              <Image
                src={t.avatar}
                alt={t.name}
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-raleway font-semibold text-[15px]">{t.name}</p>
              <p className="font-dmSans text-[13px] text-colorCodGray">{t.role}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  </div>
</section>
```

---

### Logo/Client Strip Standard

```tsx
<section className="bg-white py-10 md:py-14 border-y border-black/8" aria-label="Trusted by">
  <div className="global-container mx-auto px-4">
    <p className="font-dmSans text-[13px] text-colorCodGray text-center uppercase tracking-widest mb-8">
      Trusted by teams at
    </p>
    <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
      {logos.map((logo, i) => (
        <Image
          key={i}
          src={logo.src}
          alt={logo.name}
          width={120}
          height={40}
          className="opacity-50 hover:opacity-80 transition-opacity duration-300 object-contain"
        />
      ))}
    </div>
  </div>
</section>
```

---

### Animation Standards

All animations use the **JOS library** already installed on the site. Rules:

```tsx
// Standard scroll-reveal — apply to cards, sections, content blocks
className="jos"
data-jos-animation="fade-up"         // default for most elements
data-jos-animation="fade"            // for full sections
data-jos-animation="flip"            // for cards in grids
data-jos-delay="0.1"                 // base delay
// For sequential items in a grid — stagger by 0.1s
data-jos-delay={String(index * 0.1)}
```

Rules:
- **Never animate** hero H1, hero subtitle, hero CTA — they render above fold, must be immediate
- **Always animate** cards, section content, stats, images that are below fold
- Max delay in a sequence: `0.4s` — after that, repeat from `0`
- Use `fade-up` for content, `fade` for backgrounds, `flip` for cards in 3+ column grids
- All animations must respect `prefers-reduced-motion`:
```css
/* Add to globals.css */
@media (prefers-reduced-motion: reduce) {
  .jos {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

---

### Two-Column Section Standard (Image + Text)

Used on About page, service pages, and solution pages for alternating content blocks:

```tsx
interface TwoColumnSectionProps {
  image: string
  imageAlt: string
  imagePosition: 'left' | 'right'
  eyebrow?: string
  heading: string
  body: string
  features?: string[]
  cta?: { label: string; href: string }
  background: 'white' | 'linen'
}

// Layout
<section className={`${background === 'linen' ? 'bg-colorLinenRuffle' : 'bg-white'} py-16 md:py-24 lg:py-32`}>
  <div className="global-container mx-auto px-4">
    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center
      ${imagePosition === 'right' ? '' : 'lg:[&>*:first-child]:order-2'}`}>

      {/* Text side */}
      <div>
        {eyebrow && (
          <p className="font-dmSans text-[13px] font-medium text-colorOrangyRed uppercase tracking-widest mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="font-raleway font-bold leading-tight
          text-[28px] sm:text-[32px] md:text-[38px] lg:text-[44px] mb-4">
          {heading}
        </h2>
        <p className="font-dmSans text-[16px] leading-[1.7] text-colorCodGray mb-6">
          {body}
        </p>
        {features && (
          <ul className="space-y-3 mb-8">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 font-dmSans text-[15px]">
                <span className="text-colorOrangyRed mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
                {f}
              </li>
            ))}
          </ul>
        )}
        {cta && (
          <a href={cta.href}
            className="button rounded-[50px] border-2 border-black bg-black text-white
              hover:bg-colorOrangyRed hover:border-colorOrangyRed
              py-4 px-8 font-dmSans text-[15px] font-medium transition-all duration-300 inline-block">
            {cta.label}
          </a>
        )}
      </div>

      {/* Image side */}
      <div className="relative aspect-[4/3]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover rounded-[16px]"
        />
      </div>

    </div>
  </div>
</section>
```

---

### Visual Hierarchy Priority Order

When laying out any section, elements must communicate importance through this order:

```
1. POSITION    — Top-left to bottom-right reading flow. Most important = top/left.
2. SIZE        — Larger = more important. H1 > H2 > H3 > body.
3. WEIGHT      — Bold = important. Regular = supporting.
4. COLOUR      — colorOrangyRed = accent/action. Black = primary. colorCodGray = secondary.
5. SPACE       — More whitespace around = more important.
6. CONTRAST    — High contrast = foreground. Low contrast = background/supporting.
```

Anti-patterns that break visual hierarchy (fix these on existing pages):
- `text-colorCodGray` on `bg-colorLinenRuffle` — low contrast, fix with `text-black` for important text
- Multiple elements competing for attention with `colorOrangyRed` in one section
- Missing visual separation between sections (always use background change OR `border-t border-black/10`)
- Body text larger than H3 in same section
- Two primary CTA buttons side by side — one must always be secondary styled

---

### Icon Standards

The site uses SVG icons. Maintain this system:

```tsx
// Icon sizes — use consistently
const iconSizes = {
  sm: 'w-4 h-4',    // inline text icons
  md: 'w-5 h-5',    // button icons
  lg: 'w-6 h-6',    // card icons
  xl: 'w-8 h-8',    // feature icons
  '2xl': 'w-10 h-10', // hero icons
}

// Icon colour — always inherit from parent or use token
className="text-colorOrangyRed"   // accent icons
className="text-black"            // primary icons
className="text-colorCodGray"     // secondary/muted icons
className="text-white"            // icons on dark backgrounds

// All icons must be aria-hidden (decorative)
<svg aria-hidden="true" focusable="false" className="w-6 h-6 text-colorOrangyRed">
```

Do not mix icon libraries. If Heroicons are used, use Heroicons everywhere. If Lucide, use Lucide everywhere. Check existing codebase for which library is installed.

---

### Mobile Responsiveness Rules

Every new component must be verified at these breakpoints:
```
375px  — small phone (iPhone SE) — primary mobile target
390px  — iPhone 14/15
430px  — iPhone 14 Plus
768px  — tablet portrait
1024px — tablet landscape / small laptop
1280px — standard laptop
1440px — desktop
1920px — large desktop
```

Rules specific to this site's design:
- Hero H1 must not wrap to more than 3 lines at 375px — shorten copy if needed
- Navigation mega menu collapses to a full-screen slide-out drawer on mobile
- Cards in a 3-column grid collapse to 1 column at <768px, 2 columns at 768–1024px
- The `global-container` must have `px-4` on mobile, `px-6` on tablet, `px-8` on desktop
- Buttons stack vertically on mobile (< 480px) — use `flex-col sm:flex-row` on button groups

---

## DESIGN CONSISTENCY CHECKLIST
## Run this before marking any page complete

### Visual Hierarchy
- [ ] One H1 per page, uses primary keyword, largest text on page
- [ ] H2s are visually smaller than H1 (check responsive sizes match scale)
- [ ] H3s are visually smaller than H2
- [ ] No stat numbers use heading tags
- [ ] No step numbers use heading tags
- [ ] Section headings align correctly (centre for hero/CTA, left for content grids)

### Section Rhythm
- [ ] No two consecutive sections share the same background colour
- [ ] First section is always `bg-white`
- [ ] Last section is always `bg-black` (CTA)
- [ ] `bg-colorLinenRuffle` only appears in mid-page positions
- [ ] No use of `bg-[#0B0B0B]`, `bg-[#121212]`, or any hardcoded dark hex
- [ ] Minimum 3 sections per page

### Components
- [ ] All cards use `rounded-[20px]` (not 18, not 22)
- [ ] All images use `rounded-[16px]`
- [ ] All buttons use `rounded-[50px]`
- [ ] All cards have `ring-1 ring-black/10` at rest
- [ ] All cards have `hover:-translate-y-2 hover:shadow-lg transition-all duration-300`
- [ ] Final CTA section uses the `<CTASection>` component (not a one-off layout)
- [ ] Testimonials use `<figure>` and `<blockquote>` semantic HTML

### Typography
- [ ] All headings use `font-raleway`
- [ ] All body/paragraph text uses `font-dmSans`
- [ ] Body text uses `leading-[1.7]`
- [ ] Heading text uses `leading-tight`
- [ ] No inline `style={{ fontFamily: ... }}` overrides

### Colour
- [ ] Only `colorOrangyRed`, `colorLinenRuffle`, `colorCodGray`, `black`, `white` in use
- [ ] No hardcoded hex values anywhere in TSX files
- [ ] No default Tailwind colour classes (no `bg-orange-500`, `text-gray-600`, etc.)
- [ ] On dark sections: body text is `text-white/70`, not `text-colorCodGray`
- [ ] Currency: GBP (£) used everywhere, not USD ($)

### Animation
- [ ] JOS `jos` class on all below-fold elements
- [ ] Hero content has NO animation classes
- [ ] Sequential items in grids have staggered `data-jos-delay`
- [ ] `prefers-reduced-motion` override in globals.css

### Spacing
- [ ] Section padding matches the Spacing System (py-16 md:py-24 lg:py-32)
- [ ] Card internal padding is `p-6 lg:p-8`
- [ ] Grid gaps are `gap-6 lg:gap-8`

### Mobile
- [ ] Tested at 375px — no overflow, no horizontal scroll
- [ ] Hero H1 wraps to ≤3 lines at 375px
- [ ] Button groups use `flex-wrap` or `flex-col sm:flex-row`
- [ ] Cards are single column on mobile
