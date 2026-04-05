# Services Page — Copy Update Instructions
# File: app/services/page.jsx
# Read this file and app/services/page.jsx before making any changes.
# Do not change any component imports, layout structure, or JSX logic.
# Only update the data arrays and string literals listed below.

---

## STEP 1 — Update Metadata (lines 6–37)

Replace the entire `metadata` export with:

```js
export const metadata = {
  metadataBase: new URL("https://www.devibi.com"),
  title: "Web & Mobile App Development Services | Devibi",
  description:
    "Fixed-price web and mobile app development services for UK businesses. Launch Blueprint, MVP Sprint, Practical AI Pilot and more — weekly demos, senior team only.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "https://www.devibi.com/services",
    title: "Web & Mobile App Development Services | Devibi",
    description:
      "Fixed-price web and mobile app development services for UK businesses. Launch Blueprint, MVP Sprint, Practical AI Pilot and more — weekly demos, senior team only.",
    siteName: "Devibi",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web & Mobile App Development Services | Devibi",
    description:
      "Fixed-price web and mobile app development services for UK businesses. Launch Blueprint, MVP Sprint, Practical AI Pilot and more — weekly demos, senior team only.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};
```

---

## STEP 2 — Update heroSignals array

Replace the `heroSignals` array with:

```js
const heroSignals = [
  "Fixed price agreed before we start",
  "Weekly working demos — not status updates",
  "Strategy, design, and engineering in one team",
];
```

---

## STEP 3 — Update featuredServices array

Replace the entire `featuredServices` array with:

```js
const featuredServices = [
  {
    title: "Launch Blueprint",
    stage: "Validate",
    description:
      "Not sure what to build first? In 7 days we give you a clickable prototype, a list of real risks, and a fixed-price scope for the full build — so you know exactly what you're committing to.",
    bullets: [
      "Clickable wireflows",
      "Feature list with acceptance criteria",
      "Risk summary and fixed-price band",
    ],
    href: "/services/launch-blueprint",
  },
  {
    title: "MVP Sprint",
    stage: "Build",
    description:
      "Once the scope is agreed, we build in 8–12 weeks. Working demo every Friday. Analytics from day one. A product ready for real users — not just a demo environment.",
    bullets: [
      "Weekly working demos",
      "Analytics instrumented from day one",
      "Security and reliability built in from the start",
    ],
    href: "/services/mvp-sprint",
  },
  {
    title: "Activation Lift",
    stage: "Grow",
    description:
      "Already live but users aren't sticking around? We run data-driven experiments on your onboarding flow, pricing, and UX to find and fix the moments where people drop off.",
    bullets: [
      "A/B tests and holdout groups",
      "Activation and retention experiments",
      "Pricing and paywall tests",
    ],
    href: "/services/activation-lift",
  },
  {
    title: "Practical AI Pilot",
    stage: "Differentiate",
    description:
      "We identify the one or two places where AI will genuinely save your users time, then build and deploy it in 6–10 weeks. Document search, intake automation, support drafting — specific tools for specific problems.",
    bullets: [
      "RAG-powered search with citations",
      "Workflow automation pilot",
      "Accuracy and performance review at the end",
    ],
    href: "/services/practical-ai",
  },
];
```

---

## STEP 4 — Update serviceLanes array

Replace the entire `serviceLanes` array with:

```js
const serviceLanes = [
  {
    number: "01",
    title: "Validate",
    subtitle: "De-risk the idea before you commit to a build.",
    body:
      "We help you define the right scope, map the core user journey, and produce a fixed-price estimate — so you start confident, not hopeful.",
    items: [
      {
        title: "Launch Blueprint",
        description:
          "Clickable prototype and fixed-price scope in 7 days.",
        href: "/services/launch-blueprint",
      },
      {
        title: "Product Discovery",
        description:
          "Map features, flows, and architecture to reduce build risk.",
        href: "/services/product-discovery",
      },
      {
        title: "Technical Workshop",
        description:
          "Validate your stack and scalability path with senior engineers.",
        href: "/services/technical-workshop",
      },
    ],
  },
  {
    number: "02",
    title: "Build",
    subtitle: "From approved scope to working software.",
    body:
      "We design, build, and ship with a working demo every Friday. No disappearing for weeks. No surprises on the invoice.",
    items: [
      {
        title: "MVP Sprint",
        description:
          "Design and build in 8–12 weeks. Weekly demos and written acceptance criteria.",
        href: "/services/mvp-sprint",
      },
      {
        title: "Custom MVP Development",
        description:
          "Turn a prototype into a production-ready product with scalable foundations.",
        href: "/services/custom-mvp-development",
      },
      {
        title: "Dedicated Team",
        description:
          "A senior squad embedded with your team for ongoing builds.",
        href: "/services/dedicated-team",
      },
    ],
  },
  {
    number: "03",
    title: "Extend or Improve",
    subtitle: "Add AI, fix the UX, or grow the team.",
    body:
      "Once the product is live, we focus on the features, experiments, and team extensions that make it more valuable over time.",
    items: [
      {
        title: "Practical AI Pilot",
        description:
          "Add AI to what you already have in 6–10 weeks.",
        href: "/services/practical-ai",
      },
      {
        title: "Product Redesign",
        description:
          "Upgrade your UI with a scalable design system that improves user experience.",
        href: "/services/product-redesign",
      },
      {
        title: "Team Extension",
        description:
          "Add senior designers and engineers on demand without slowing down your roadmap.",
        href: "/services/team-extension",
      },
    ],
  },
];
```

---

## STEP 5 — Update engagementModels array

Replace the entire `engagementModels` array with:

```js
const engagementModels = [
  {
    title: "Fixed-scope project",
    description:
      "Best for Launch Blueprint, MVP Sprint, Activation Lift, and Practical AI Pilot — any engagement where the outcome is defined.",
    bullets: [
      "Defined deliverables, timeline, and price before we start",
      "Weekly working demos and written acceptance criteria",
      "Clear reporting on risks and trade-offs throughout",
    ],
  },
  {
    title: "Dedicated team",
    description:
      "Best for ongoing product development, continuous improvement, and shared roadmap ownership.",
    bullets: [
      "A senior product squad embedded with your team",
      "Rolling roadmap and regular experimentation",
      "Shared project tools, rituals, and velocity tracking",
    ],
  },
];
```

---

## STEP 6 — Remove fake testimonials

Find the `testimonials` array (currently contains Max Weber / Acme Inc., Douglas Smith / Stellar SaaS, Abraham Maslo / Fintech Innovations).

These are placeholder names — remove them entirely.

Replace with an empty array:

```js
const testimonials = [];
```

Then find the JSX section that renders testimonials. If it maps over the `testimonials` array, it will render nothing when empty — that is correct and expected.

If there is a section heading (e.g. "What Our Clients Say") that only renders when `testimonials.length > 0`, leave that conditional as-is. If the section heading renders unconditionally, wrap it in a conditional:

```jsx
{testimonials.length > 0 && (
  <section>
    {/* testimonials section */}
  </section>
)}
```

Do not add placeholder or invented quotes. Leave this section empty until real testimonials are available.

---

## STEP 7 — Update FAQ section heading in JSX

Search the JSX for the string `"Questions Founders Ask"` or `"Founders Ask"`.

Replace with:

```
"Common Questions"
```

---

## STEP 8 — Update hero section heading in JSX

Search the JSX for the hero H1 text. It currently reads one of:
- `"A Service for Every Stage of Your B2B SaaS Journey"`
- `"Our Services"`

Replace with:

```
"Services Built Around What You're Trying to Achieve"
```

If there is a hero subtitle or body paragraph beneath the H1, replace it with:

```
"Whether you're validating an idea, building a product, or adding AI to what you already have — we have a fixed-price service for it. Strategy, design, and engineering in one team. Weekly demos. No surprises."
```

---

## STEP 9 — Update the transparency/process section heading

Search for `"Radical Transparency, Delivered Weekly"` in the JSX.

Replace with:

```
"No Black Boxes. Weekly Working Software."
```

If there is a body paragraph in that section, replace it with:

```
"We work in one-week sprints. Every Friday you see a demo of working software — not a status update, not a slide deck. Every feature has written acceptance criteria before a single line of code is written, and you have full access to the project board throughout."
```

---

## STEP 10 — Update the stat in the transparency section

Search for `"100% Weekly demo success rate"` or any stat that says 100%.

Replace with:

```
"8–12 weeks from kick-off to live product"
```

Keep `"7 Days to a clickable prototype"` unchanged.

---

## STEP 11 — Update the "What We Measure" section heading

Search for `"What We Measure"` in the JSX.

Replace the section heading with:

```
"We Track the Metrics That Matter to Your Business"
```

If there is a subtitle/body text under that heading, replace it with:

```
"Not lines of code or tasks closed — the numbers your users, clients, and investors actually care about."
```

---

## STEP 12 — Update the "Ways to Work With Us" section heading

Search for `"Ways to Work With Us"` in the JSX.

Replace with:

```
"Two Ways to Work With Us"
```

If there is a subtitle, replace it with:

```
"Both include a fixed price agreed upfront, weekly demos, and direct access to the senior team doing the work."
```

---

## STEP 13 — Update the final CTA section

Search for the final CTA section. It likely contains a heading and a button.

Replace the CTA heading with:

```
"Not Sure Where to Start? That's What the Discovery Call Is For."
```

Replace the CTA body text with:

```
"Thirty minutes. We'll look at what you're building, tell you which service fits, and give you a rough price band before the call ends. No pitch, no follow-up pressure."
```

Primary CTA button label: `"Book a Free 30-Minute Call"`
Secondary CTA button label (if present): `"See our pricing →"`

---

## STEP 14 — Update the "Core Services" section heading

Search for `"Our Core Services"` in the JSX.

Replace with:

```
"The Four Services Most Clients Start With"
```

If there is a subtitle beneath it, replace with:

```
"Each one is fixed-price, time-boxed, and built around a specific outcome."
```

---

## STEP 15 — Update the "Pick Your Lane" section heading

Search for `"Pick Your Lane"` in the JSX.

Replace with:

```
"Not Sure Which Service Fits? Start Here."
```

If there is a subtitle, replace with:

```
"Pick the stage you're at."
```

---

## STEP 16 — Update the "Full-Cycle Approach" section heading

Search for `"A Full-Cycle Approach to Product Success"` in the JSX.

Replace with:

```
"We Cover the Whole Build — Not Just Part of It"
```

If there is a subtitle, replace with:

```
"Research, design, and development in one team. No briefing handoffs between agencies."
```

---

## VERIFICATION CHECKLIST

Before marking this task complete, confirm:

- [ ] `metadata.title` is `"Web & Mobile App Development Services | Devibi"`
- [ ] `metadata.description` does not mention "B2B SaaS" as the only audience
- [ ] `metadata.openGraph.locale` is `"en_GB"`
- [ ] `heroSignals` array has 3 updated items
- [ ] `featuredServices` descriptions are ICP-neutral (not SaaS-only)
- [ ] `serviceLanes[2].title` is `"Extend or Improve"` (not "Scale")
- [ ] `testimonials` array is empty — no fake names remain in the file
- [ ] No testimonials section is rendered when `testimonials` is empty
- [ ] Hero H1 updated
- [ ] FAQ section label changed from "Questions Founders Ask" to "Common Questions"
- [ ] "Radical Transparency, Delivered Weekly" heading replaced
- [ ] "100% Weekly demo success rate" stat replaced
- [ ] No hardcoded hex values introduced
- [ ] No new arbitrary Tailwind colour classes introduced
- [ ] All fonts remain `font-raleway` (headings) and `font-dmSans` (body)
- [ ] No exclamation marks in any copy
- [ ] No USD ($) currency symbols in any copy
- [ ] British English spelling throughout (e.g. "recognised" not "recognized")

---

## SESSION PROMPT

Paste this into Claude Code to run the update:

```
Read devibi-docs/services-page-copy.md and app/services/page.jsx.
Implement all steps in services-page-copy.md exactly as written.
Do not change any imports, component structure, or JSX logic — only update
the data arrays and string literals listed in each step.
Read app/services/page.jsx fully before making any edits.
Run through the verification checklist at the end and confirm each item.
```
