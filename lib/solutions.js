import { urlFor } from "@/lib/seo/meta";
import { breadcrumbLD, itemListLD } from "@/lib/jsonld";

export const SOLUTIONS = [
  {
    slug: "saas-founders",
    navTitle: "For SaaS Founders",
    heroEyebrow: "For SaaS Founders",
    overviewDescription:
      "Build, launch, and activate your B2B SaaS product with a senior team that ships fast and keeps focus on real customer value.",
    overviewHighlights: [
      "Fixed-price MVP sprints",
      "Weekly demos and transparent delivery",
      "Activation-first product thinking",
    ],
    metaTitle: "SaaS Web and Mobile App Development UK | Devibi",
    metaDescription:
      "We build B2B SaaS web apps and mobile apps for UK founders. Fixed-price MVP sprints, weekly demos and an obsession with user activation. UK-registered agency.",
    heroTitle: "Web and Mobile App Development for UK SaaS Founders",
    heroBody:
      "We build B2B SaaS products and make sure users actually activate. Fixed-price MVP sprints. Weekly working software. A team that treats your budget like it's their own.",
    heroImage: {
      src: "/assets/img_placeholder/th-1/hero-dashboard.jpg",
      alt: "SaaS product dashboard on a desktop screen",
    },
    heroPrimaryCta: { label: "Book a Backlog Tear-Down", href: "/contact" },
    heroSecondaryCta: { label: "See Our Work", href: "/portfolio" },
    painHeading: "Sound Familiar?",
    pains: [
      {
        title: "You've launched but users aren't activating",
        body:
          "Sign-ups are coming in. Activation isn't. Most agencies build features and move on — we stay focused on whether users are actually reaching value.",
      },
      {
        title: "Your agency goes quiet between updates",
        body:
          "Two weeks go by with no visible progress. Then a catch-up call full of reasons why things took longer than expected. That's not how we work.",
      },
      {
        title: "The scope keeps growing, and so does the budget",
        body:
          "Every week there's a new \"essential\" feature. The original quote feels like a distant memory. We fix scope before we write a line of code — and we stick to it.",
      },
    ],
    buildHeading: "What We Build for SaaS Founders",
    buildCards: [
      {
        title: "SaaS Web Apps",
        description:
          "Full-stack web applications built to scale. Designed for your users, not for a demo.",
      },
      {
        title: "Mobile Apps",
        description:
          "iOS and Android apps that extend your SaaS product to mobile — or standalone apps built from scratch.",
      },
      {
        title: "MVP Sprints",
        description:
          "From validated concept to working product in 8–12 weeks. Fixed price. No open-ended engagements.",
      },
      {
        title: "AI Feature Development",
        description:
          "Add AI to your product — smart search, automated summaries, predictive suggestions, conversational interfaces. Built in weeks, not quarters.",
      },
      {
        title: "Activation Lift",
        description:
          "Already live but struggling with activation? We run data-driven experiments to find and fix the moments where users drop off.",
      },
      {
        title: "Product Discovery",
        description:
          "Not sure what to build? We spend a week defining your product, validating your assumptions and scoping the build — so you start with confidence.",
      },
    ],
    servicesHeading: "Our Services for SaaS Founders",
    services: [
      { title: "Launch Blueprint", href: "/services/launch-blueprint" },
      { title: "MVP Sprint", href: "/services/mvp-sprint" },
      { title: "Activation Lift", href: "/services/activation-lift" },
      { title: "Practical AI Pilot", href: "/services/practical-ai" },
    ],
    proofHeading: "SaaS Products We've Built",
    proofItems: [
      {
        title: "Fractal Pay",
        href: "/portfolio/fractal-pay",
        image: "/assets/img_placeholder/th-1/fractal-pay-hero.jpg",
        alt: "Fractal Pay case study preview",
      },
      {
        title: "Finpilot Mobile",
        href: "/portfolio/finpilot-mobile",
        image: "/assets/img_placeholder/th-1/mobile-app-development-hero.jpg",
        alt: "Finpilot Mobile case study preview",
      },
      {
        title: "Terra Analytics",
        href: "/portfolio/terra-analytics",
        image: "/assets/img_placeholder/th-1/funfact-image.jpg",
        alt: "Terra Analytics case study preview",
      },
    ],
    cta: {
      heading: "Ready to Build a Product Your Users Love?",
      body:
        "We'll start with a free 30-minute call. Tell us where you are, what you're trying to build and what's not working. We'll tell you how we'd approach it.",
      primary: { label: "Book a Free Call", href: "/contact" },
      secondary: { label: "See Pricing", href: "/pricing" },
    },
    ogImage: "/og/saas-founders.jpg",
  },
  {
    slug: "law-firms",
    navTitle: "For Law Firms",
    heroEyebrow: "For Law Firms",
    overviewDescription:
      "Build legal software that reduces admin, improves client experience, and puts practical AI to work inside the firm.",
    overviewHighlights: [
      "Client intake automation",
      "Document AI tools",
      "Custom case and workflow systems",
    ],
    metaTitle: "Web Apps and AI Tools for UK Law Firms | Devibi",
    metaDescription:
      "We build AI-powered web apps for UK law firms — client intake portals, document AI tools, case management systems and client portals. UK-registered agency.",
    heroTitle: "Web Apps and AI Tools Built for UK Law Firms",
    heroBody:
      "Client intake portals. AI document tools. Case management systems. We build legal web apps that cut admin time and keep clients informed — without the six-figure price tag.",
    heroImage: {
      src: "/assets/img_placeholder/th-1/practical-ai-hero.jpg",
      alt: "Legal operations dashboard for a UK law firm",
    },
    heroPrimaryCta: { label: "Book a Free Discovery Call", href: "/contact" },
    heroSecondaryCta: { label: "See Our Work", href: "/portfolio" },
    painHeading: "The Problems We Solve for Law Firms",
    pains: [
      {
        title: "Client onboarding is still running on email and paper forms",
        body:
          "Every new client means a chain of emails, chased documents and manual data entry. It's slow, it looks unprofessional and it costs your team hours every week.",
      },
      {
        title: "Lawyers are doing work that AI could handle in minutes",
        body:
          "Document review, summarisation, precedent searching — these are tasks AI can do well. Most firms are still doing them manually because nobody has built them the right tool yet.",
      },
      {
        title: "Your practice management software does 80% of what you need",
        body:
          "The remaining 20% is the part that matters most to your firm. Off-the-shelf software won't build it. We will.",
      },
    ],
    buildHeading: "What We Build for Law Firms",
    buildCards: [
      {
        title: "Client Intake Portals",
        description:
          "Clients fill in a single form. Documents get uploaded directly. Your team gets a complete case file — no chasing, no emails, no manual entry.",
      },
      {
        title: "AI Document Tools",
        description:
          "Upload a contract, a brief or a court document. Get a structured summary in seconds. Flag key clauses. Compare versions. Built on your firm's data.",
      },
      {
        title: "Case Management Systems",
        description:
          "Custom workflows built around how your firm works — not how a software company thinks you work.",
      },
      {
        title: "Client Portals",
        description:
          "Secure login for clients to view case progress, upload documents, sign forms and communicate with their solicitor. No more \"just checking in\" emails.",
      },
      {
        title: "Time and Billing Automation",
        description:
          "Automatic time capture, invoice generation and payment tracking. Less admin. Fewer disputes.",
      },
      {
        title: "Contract Management",
        description:
          "Track, version and manage contracts across your firm. Flag renewal dates. Route for approval. Archive automatically.",
      },
    ],
    servicesHeading: "Our Services for Law Firms",
    services: [
      { title: "Practical AI Pilot", href: "/services/practical-ai" },
      { title: "Web App Design", href: "/services/web-app-design" },
      { title: "Custom MVP Development", href: "/services/custom-mvp-development" },
      { title: "No-Code Development", href: "/services/no-code-development" },
    ],
    insight: {
      heading: "Why UK Law Firms Are Building AI Tools Now",
      paragraphs: [
        "The firms winning new work in 2026 are the ones that respond faster, onboard smoother and give clients better visibility of their case.",
        "AI makes all three possible without hiring more people.",
        "We help UK law firms identify the one or two AI use cases that will have the biggest impact on their practice — and build them in weeks, not years.",
        "You don't need a data science team. You need a practical AI pilot and a development agency that knows how to build it.",
      ],
      link: {
        label: "See how our Practical AI Pilot works →",
        href: "/services/practical-ai",
      },
    },
    cta: {
      heading: "Let's Talk About What Your Firm Needs",
      body:
        "Book a free 30-minute call. Tell us what's eating your team's time and what clients are asking for. We'll tell you what we'd build and what it would cost.",
      primary: { label: "Book a Free 30-Minute Call", href: "/contact" },
      secondary: { label: "See Our Work", href: "/portfolio" },
    },
    ogImage: "/og/law-firms.jpg",
  },
  {
    slug: "real-estate",
    navTitle: "For Estate Agents",
    heroEyebrow: "For Estate Agents and Property Firms",
    overviewDescription:
      "Create custom CRMs, portals, apps, and AI lead workflows built for the way UK property businesses actually operate.",
    overviewHighlights: [
      "Property-focused CRMs",
      "Agent and client portals",
      "AI lead automation",
    ],
    metaTitle: "Web Apps and Mobile Apps for UK Estate Agents | Devibi",
    metaDescription:
      "We build custom CRMs, property portals, mobile apps and AI lead tools for UK estate agents and property firms. UK-registered web and mobile app development agency.",
    heroTitle: "Web Apps and Mobile Apps for UK Estate Agents",
    heroBody:
      "Custom CRMs. Property portals. Agent mobile apps. AI lead automation. Built for how UK estate agents actually work — not how a software company assumes you work.",
    heroImage: {
      src: "/assets/img_placeholder/th-1/matter-city-hero.jpg",
      alt: "Property software dashboard for an estate agency",
    },
    heroPrimaryCta: { label: "Discuss Your Project", href: "/contact" },
    heroSecondaryCta: { label: "See Our Work", href: "/portfolio" },
    painHeading: "Problems We Hear From Property Firms",
    pains: [
      {
        title: "Your CRM was built for someone else's workflow",
        body:
          "You've spent years adapting the way your agency works to fit software that doesn't quite fit. It should be the other way around.",
      },
      {
        title: "Leads go cold because follow-up is manual",
        body:
          "A new enquiry comes in. Someone means to call back. Three days pass. The lead has gone to a competitor. Automated follow-up fixes this — but only if someone builds it for you.",
      },
      {
        title: "You're paying for features you don't use",
        body:
          "Most off-the-shelf property software charges for a hundred features. Your agency uses twelve of them. A custom build means you pay for what you need and get everything you asked for.",
      },
    ],
    buildHeading: "What We Build for Property Businesses",
    buildCards: [
      {
        title: "Estate Agent CRMs",
        description:
          "A CRM built around your sales process, your team structure and your reporting needs. No workarounds. No unused tabs.",
      },
      {
        title: "Property Listing Portals",
        description:
          "Custom property search and listing platforms for residential, commercial or lettings — with your branding and your rules.",
      },
      {
        title: "Client and Investor Portals",
        description:
          "Secure login for buyers, sellers and investors to track progress, view documents and communicate with their agent — all in one place.",
      },
      {
        title: "AI Lead Automation",
        description:
          "New enquiry comes in. AI scores it, routes it to the right agent and sends an immediate follow-up message. Response time goes from hours to seconds.",
      },
      {
        title: "Agent Mobile Apps",
        description:
          "Property details, viewing schedules, client notes and team communication — in an app your agents will actually open.",
      },
      {
        title: "Property Management Tools",
        description:
          "Maintenance requests, tenant communication, rent tracking and compliance documents — managed in one place.",
      },
    ],
    servicesHeading: "Our Services for Property Firms",
    services: [
      { title: "Web Development", href: "/services/web-development" },
      { title: "Mobile App Development", href: "/services/mobile-app-development" },
      { title: "Web App Design", href: "/services/web-app-design" },
      { title: "Practical AI Pilot", href: "/services/practical-ai" },
    ],
    cta: {
      heading: "Got a Property Software Project in Mind?",
      body:
        "Tell us what you need built. We'll come back to you within one working day with how we'd approach it and a rough cost estimate.",
      primary: { label: "Start a Conversation", href: "/contact" },
      secondary: { label: "See Pricing", href: "/pricing" },
    },
    ogImage: "/og/real-estate.jpg",
  },
  {
    slug: "accounting-firms",
    navTitle: "For Accounting Firms",
    heroEyebrow: "For Accounting and Finance Firms",
    overviewDescription:
      "Automate repetitive finance work with AI-powered portals, workflows, reporting tools, and bookkeeping systems.",
    overviewHighlights: [
      "Invoice and document automation",
      "Client reporting workflows",
      "Secure accounting portals",
    ],
    metaTitle: "Web Apps and AI Automation for UK Accounting Firms | Devibi",
    metaDescription:
      "We build AI-powered web apps for UK accounting firms — client portals, invoice automation, workflow tools and custom reporting. UK-registered agency.",
    heroTitle: "Web Apps and AI Automation for UK Accounting Firms",
    heroBody:
      "Client portals. AI invoice processing. Automated reporting. We build the web apps that cut the admin your team is doing manually — and give your clients better visibility of their finances.",
    heroImage: {
      src: "/assets/img_placeholder/th-1/practical-ai-main.jpg",
      alt: "Accounting automation dashboard for a finance firm",
    },
    heroPrimaryCta: { label: "Start With an AI Pilot", href: "/contact" },
    heroSecondaryCta: { label: "See Our Work", href: "/portfolio" },
    painHeading: "Does This Sound Like Your Firm?",
    pains: [
      {
        title: "Your team spends hours on work that software should handle",
        body:
          "Data entry. Invoice coding. Pulling numbers from one system to paste into another. These are tasks that AI handles reliably in seconds — but only once someone builds the tool.",
      },
      {
        title: "Client reporting takes a full day every month",
        body:
          "Pulling figures, formatting them, writing the narrative, getting it approved and sending it out. Every month. The same process. We automate the parts that don't need a human.",
      },
      {
        title: "Clients still chase you for updates over email",
        body:
          "They don't know where things stand. You spend time on status calls that a client portal would make unnecessary. Every call you take for an update is a call you're not spending on work that matters.",
      },
    ],
    buildHeading: "What We Build for Accounting Firms",
    buildCards: [
      {
        title: "Client Portals",
        description:
          "Clients log in to see their accounts, upload documents, sign off on work and track outstanding items — without sending a single email.",
      },
      {
        title: "AI Invoice Processing",
        description:
          "Upload a batch of invoices. AI extracts the data, categorises each line and flags anything unusual for human review. Ready for approval in minutes.",
      },
      {
        title: "Automated Client Reporting",
        description:
          "Connect to your data sources. AI generates a structured monthly report with commentary — ready to review and send in a fraction of the time.",
      },
      {
        title: "Workflow Automation",
        description:
          "Recurring tasks, approval chains, deadline reminders — automated so nothing falls through the gaps.",
      },
      {
        title: "Custom Bookkeeping Tools",
        description:
          "Built around your processes and integrated directly with Xero or QuickBooks — not a workaround, a proper integration.",
      },
      {
        title: "Compliance Tracking",
        description:
          "Document checklists, deadline calendars, audit trails and automatic escalation when something is overdue.",
      },
    ],
    servicesHeading: "Our Services for Accounting Firms",
    services: [
      { title: "Practical AI Pilot", href: "/services/practical-ai" },
      { title: "Web App Design", href: "/services/web-app-design" },
      { title: "No-Code Development", href: "/services/no-code-development" },
      { title: "Custom MVP Development", href: "/services/custom-mvp-development" },
    ],
    insight: {
      heading: "Why UK Accountants Are Investing in AI Tools in 2026",
      paragraphs: [
        "AI won't replace accountants. But accountants who use AI will replace those who don't.",
        "The firms that are winning right now are the ones automating the repeatable work — so their team can focus on the advisory work clients actually value and pay a premium for.",
        "We help UK accounting practices identify the two or three AI workflows that would have the biggest impact on capacity and profitability — then build them as part of a fixed-price AI pilot.",
      ],
      link: {
        label: "See how our Practical AI Pilot works →",
        href: "/services/practical-ai",
      },
    },
    cta: {
      heading: "Let's Free Up Your Team's Time",
      body:
        "Book a free AI Discovery Call. We'll spend 30 minutes understanding your current workflows and tell you exactly which ones are worth automating — and what it would cost.",
      primary: { label: "Book a Free AI Discovery Call", href: "/contact" },
      secondary: { label: "See Pricing", href: "/pricing" },
    },
    ogImage: "/og/accounting-firms.jpg",
  },
];

export function getSolution(slug) {
  return SOLUTIONS.find((solution) => solution.slug === slug) || null;
}

function createPageMetadata({ title, description, path, imagePath }) {
  const brandedTitle = title.endsWith("| Devibi") ? title : `${title} | Devibi`;
  const canonical = urlFor(path);
  const image = imagePath ? urlFor(imagePath) : undefined;

  return {
    title: brandedTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: brandedTitle,
      description,
      url: canonical,
      siteName: "Devibi",
      locale: "en_GB",
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 630, alt: brandedTitle }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: image ? [image] : [],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function createSolutionsIndexMetadata() {
  return createPageMetadata({
    title: "Software Solutions for UK Businesses",
    description:
      "Explore Devibi's AI-powered software solutions for UK SaaS founders, law firms, estate agents, and accounting firms. Find the right build path for your team.",
    path: "/solutions",
    imagePath: "/og/solutions.jpg",
  });
}

export function createSolutionMetadata(solution) {
  return createPageMetadata({
    title: solution.metaTitle,
    description: solution.metaDescription,
    path: `/solutions/${solution.slug}`,
    imagePath: solution.ogImage,
  });
}

export function getSolutionsIndexBreadcrumbItems() {
  return [
    { label: "Home", href: "/" },
    { label: "Solutions" },
  ];
}

export function getSolutionsIndexBreadcrumbJsonLd() {
  return breadcrumbLD([
    { name: "Home", item: urlFor("/") },
    { name: "Solutions", item: urlFor("/solutions") },
  ]);
}

export function getSolutionsIndexItemListJsonLd() {
  return itemListLD(
    SOLUTIONS.map((solution) => ({
      name: solution.navTitle,
      url: urlFor(`/solutions/${solution.slug}`),
    }))
  );
}

export function getSolutionBreadcrumbItems(solution) {
  return [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/solutions" },
    { label: solution.navTitle },
  ];
}

export function getSolutionBreadcrumbJsonLd(solution) {
  return breadcrumbLD([
    { name: "Home", item: urlFor("/") },
    { name: "Solutions", item: urlFor("/solutions") },
    { name: solution.navTitle, item: urlFor(`/solutions/${solution.slug}`) },
  ]);
}

export function getSolutionServiceJsonLd(solution) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.metaTitle,
    description: solution.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Devibi",
      url: urlFor("/"),
    },
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    serviceType: solution.heroEyebrow || solution.navTitle,
    url: urlFor(`/solutions/${solution.slug}`),
    image: urlFor(solution.ogImage),
  };
}
