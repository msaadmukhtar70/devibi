// Force SSG + ISR (daily) and block SSR
export const revalidate = 86400;
export const dynamic = "error";

// SEO Optimized Metadata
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

import Link from "next/link";
import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import Breadcrumb from "@/components/Breadcrumb";
import ServicesAccordion from "@/components/ServicesAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { ALL_SERVICES } from "@/lib/services";
import { generateServiceListJsonLd } from "@/lib/jsonld/services";
import { orgLD, websiteLD, breadcrumbLD, faqLD } from "@/lib/jsonld";
import { SERVICES_FAQS } from "@/lib/page-faqs";

const heroSignals = [
  "Fixed price agreed before we start",
  "Weekly working demos — not status updates",
  "Strategy, design, and engineering in one team",
];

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
          "Turn your prototype into a production-ready product with scalable foundations.",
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
          "Add senior designers and developers on demand without slowing down the roadmap.",
        href: "/services/team-extension",
      },
    ],
  },
];

const serviceTracks = [
  {
    number: "01",
    title: "Strategy",
    description:
      "Clarity first. We define scope, prioritise the right work, and remove avoidable risk before build begins.",
    items: [
      { title: "Launch Blueprint", href: "/services/launch-blueprint" },
      { title: "Product Discovery", href: "/services/product-discovery" },
      { title: "Technical Workshop", href: "/services/technical-workshop" },
    ],
  },
  {
    number: "02",
    title: "Build",
    description:
      "Modern web and mobile product delivery with senior execution, weekly visibility, and outcome-led sprinting.",
    items: [
      { title: "Web Development", href: "/services/web-development" },
      { title: "Mobile App Development", href: "/services/mobile-app-development" },
      { title: "No-Code Development", href: "/services/no-code-development" },
      { title: "Custom MVP Development", href: "/services/custom-mvp-development" },
    ],
  },
  {
    number: "03",
    title: "Design & Growth",
    description:
      "From UX improvements to activation lifts, we shape the experience around adoption, trust, and momentum.",
    items: [
      { title: "Website Design", href: "/services/website-design" },
      { title: "Web App Design", href: "/services/web-app-design" },
      { title: "UX Audit", href: "/services/ux-audit" },
      { title: "Activation Lift", href: "/services/activation-lift" },
    ],
  },
];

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

const measurementChips = [
  "Activation rate",
  "Time to first value",
  "Week-4 retention",
  "Tickets resolved",
  "Net revenue",
  "Cycle time",
];

const testimonials = [];

function Services() {
  const jsonLd = generateServiceListJsonLd(ALL_SERVICES);
  const breadcrumb = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Our Services", item: "/services" },
  ]);
  const servicesFaqJsonLd = faqLD(SERVICES_FAQS);

  const H1 =
    "font-raleway text-[40px] leading-[1.06] sm:text-[48px] lg:text-[64px] xl:text-[80px]";
  const H2 =
    "font-raleway text-[32px] leading-[1.06] sm:text-[40px] lg:text-[56px] xl:text-[64px]";
  const H3 =
    "font-raleway text-[22px] leading-[1.15] sm:text-[24px] lg:text-[28px]";
  const LEAD = "font-dmSans text-[18px] leading-[1.7] lg:text-[21px]";
  const BODY = "font-dmSans text-[15px] leading-[1.7] sm:text-base";
  const LABEL =
    "inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 font-dmSans text-[13px] font-semibold uppercase tracking-[0.12em] text-black/70";
  const PRIMARY_BUTTON =
    "button rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";
  const SECONDARY_BUTTON =
    "button rounded-[50px] border-2 border-black bg-transparent py-4 text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle font-dmSans">
        <Breadcrumb
          title="Our Services"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Our Services" },
          ]}
        />

        <section className="relative overflow-hidden pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-12 h-[260px] w-[260px] lg:h-[340px] lg:w-[340px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-10 h-[180px] w-[180px] lg:h-[230px] lg:w-[230px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className={LABEL}>
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  Strategy, build and growth
                </div>
                <h2 className={`${H2} mt-6 max-w-[12ch] text-black`}>
                  Services Built Around What You&apos;re Trying to Achieve
                </h2>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  Whether you&apos;re validating an idea, building a product, or
                  adding AI to what you already have — we have a fixed-price
                  service for it. Strategy, design, and engineering in one
                  team. Weekly demos. No surprises.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Book a Free Call
                  </Link>
                  <Link href="/portfolio" className={SECONDARY_BUTTON}>
                    See Our Work
                  </Link>
                </div>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {heroSignals.map((item) => (
                    <li
                      key={item}
                      className="liquid-glass rounded-[22px] px-5 py-4 text-[15px] leading-[1.7] text-black"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="liquid-glass rounded-[32px] p-5 lg:p-6">
                <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(255,246,242,0.88))] p-6 ring-1 ring-black/10 lg:p-8">
                  <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-colorOrangyRed/10 blur-2xl" />
                  <div className="rounded-full bg-white/80 px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70 backdrop-blur-sm">
                    What you always get
                  </div>

                  <div className="mt-6 rounded-[22px] border border-black/8 bg-white/80 p-5">
                    <p className="font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/45">
                      Response window
                    </p>
                    <p className="mt-3 font-raleway text-[34px] font-bold leading-[1.05] text-black">
                      48-hour scope response
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.7] text-black/68">
                      A short plan with features, risks, timeline, and a price
                      band so you can make a decision fast.
                    </p>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[22px] border border-black/8 bg-white/78 p-5">
                      <p className="font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/45">
                        Delivery style
                      </p>
                      <p className="mt-3 font-raleway text-[28px] font-bold leading-[1.05] text-black">
                        Fixed outcomes
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.7] text-black/68">
                        Clear deliverables and acceptance criteria from the
                        start.
                      </p>
                    </div>

                    <div className="rounded-[22px] border border-black/8 bg-black p-5 text-white">
                      <p className="font-dmSans text-[12px] uppercase tracking-[0.12em] text-white/55">
                        Visibility
                      </p>
                      <p className="mt-3 font-raleway text-[28px] font-bold leading-[1.05] text-colorOrangyRed">
                        Weekly demos
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.7] text-white/75">
                        Working software shown every single week.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-[22px] border border-black/8 bg-white/78 p-5">
                    <p className="font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/45">
                      Team model
                    </p>
                    <p className="mt-3 font-raleway text-[28px] font-bold leading-[1.08] text-black">
                      Strategy, design, and engineering in one team
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.7] text-black/68">
                      No handoff-heavy process, no black-box development, and no
                      dead time between decisions and delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className={LABEL}>
                <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                Core services
              </p>
              <h2 className={`${H2} mt-5 text-black`}>
                The Four Services Most Clients Start With
              </h2>
              <p className={`${LEAD} mt-5 text-black/78`}>
                Each one is fixed-price, time-boxed, and built around a
                specific outcome.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {featuredServices.map((service) => (
                <article
                  key={service.title}
                  className="liquid-glass flex h-full flex-col rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(25,25,25,0.10)] lg:p-8"
                >
                  <div className="inline-flex items-center gap-3 self-start">
                    <span className="rounded-full bg-colorOrangyRed/10 px-3 py-1 font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                      {service.stage}
                    </span>
                  </div>
                  <h3 className={`${H3} mt-5 text-black`}>{service.title}</h3>
                  <p className={`${BODY} mt-4 flex-1 text-black/70`}>
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3 text-[15px] leading-[1.6] text-black/72">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-[10px] h-2 w-2 rounded-full bg-colorOrangyRed" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="mt-8 inline-flex items-center gap-2 self-start font-dmSans text-[15px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                  >
                    Learn more
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className={LABEL}>
                <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                Not Sure Which Service Fits? Start Here.
              </p>
              <h2 className={`${H2} mt-5 text-black`}>
                Not Sure Which Service Fits? Start Here.
              </h2>
              <p className={`${BODY} mt-5 text-black/68`}>
                Pick the stage you&apos;re at.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {serviceLanes.map((lane) => (
                <div
                  key={lane.title}
                  className="liquid-glass rounded-[30px] p-6 lg:p-8 xl:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
                    <div>
                      <div className="inline-flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black font-dmSans text-[13px] font-semibold text-white">
                          {lane.number}
                        </span>
                        <span className="rounded-full bg-colorOrangyRed/10 px-3 py-1 font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                          {lane.title}
                        </span>
                      </div>
                      <h3 className={`${H3} mt-5 text-black`}>{lane.subtitle}</h3>
                      <p className={`${BODY} mt-4 text-black/68`}>{lane.body}</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {lane.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="group rounded-[24px] border border-black/8 bg-white/74 p-5 shadow-[0_14px_36px_rgba(25,25,25,0.06)] transition-all duration-200 hover:-translate-y-1"
                        >
                          <p className="font-raleway text-[22px] font-bold leading-[1.15] text-black">
                            {item.title}
                          </p>
                          <p className={`${BODY} mt-3 text-black/68`}>
                            {item.description}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 font-dmSans text-[14px] font-semibold text-black transition-colors group-hover:text-colorOrangyRed">
                            Explore
                            <span aria-hidden="true">→</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden pb-20 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-0 h-[220px] w-[220px]" />
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className={LABEL}>
                <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                Full-cycle support
              </p>
              <h2 className={`${H2} mt-5 text-black`}>
                We Cover the Whole Build — Not Just Part of It
              </h2>
              <p className={`${BODY} mt-5 text-black/68`}>
                Research, design, and development in one team. No briefing
                handoffs between agencies.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {serviceTracks.map((track) => (
                <article
                  key={track.title}
                  className="liquid-glass h-full rounded-[28px] p-6 lg:p-8"
                >
                  <div className="inline-flex items-center gap-3">
                    <span className="font-dmSans text-[12px] font-semibold tracking-[0.12em] text-colorOrangyRed">
                      {track.number}
                    </span>
                    <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40">
                      Service track
                    </span>
                  </div>
                  <h3 className={`${H3} mt-5 text-black`}>{track.title}</h3>
                  <p className={`${BODY} mt-4 text-black/68`}>
                    {track.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {track.items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between rounded-[18px] border border-black/8 bg-white/72 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <span className="font-dmSans text-[15px] font-semibold text-black">
                            {item.title}
                          </span>
                          <span className="text-black/40 transition-colors group-hover:text-colorOrangyRed">
                            ↗
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="global-container px-4">
            <div className="liquid-glass rounded-[32px] p-6 lg:p-8 xl:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] xl:gap-10">
                <div>
                  <p className={LABEL}>
                    <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                    Two Ways to Work With Us
                  </p>
                  <h2 className={`${H2} mt-5 max-w-[11ch] text-black`}>
                    Two Ways to Work With Us
                  </h2>
                  <p className={`${LEAD} mt-5 max-w-2xl text-black/76`}>
                    Both include a fixed price agreed upfront, weekly demos,
                    and direct access to the senior team doing the work.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {measurementChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-black/8 bg-white/72 px-4 py-2 font-dmSans text-[13px] font-semibold text-black/62"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link href="/contact" className={PRIMARY_BUTTON}>
                      Book a Free Call
                    </Link>
                  </div>
                </div>

                <div className="grid gap-4">
                  {engagementModels.map((model) => (
                    <article
                      key={model.title}
                      className="rounded-[26px] border border-black/8 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(255,246,242,0.82))] p-6 shadow-[0_14px_36px_rgba(25,25,25,0.06)]"
                    >
                      <div className="inline-flex items-center gap-3">
                        <span className="font-dmSans text-[12px] font-semibold tracking-[0.12em] text-colorOrangyRed">
                          {model.title === "Fixed-scope project" ? "01" : "02"}
                        </span>
                        <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40">
                          Engagement model
                        </span>
                      </div>
                      <h3 className={`${H3} mt-4 text-black`}>{model.title}</h3>
                      <p className={`${BODY} mt-3 text-black/70`}>
                        {model.description}
                      </p>
                      <ul className="mt-5 space-y-3 text-[15px] leading-[1.65] text-black/76">
                        {model.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span className="mt-[10px] h-2 w-2 rounded-full bg-colorOrangyRed" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="global-container px-4">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] xl:gap-10">
              <div className="liquid-glass rounded-[32px] p-6 lg:p-8">
                <p className={LABEL}>
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  FAQs
                </p>
                <h2 className={`${H2} mt-5 text-black`}>
                  Common Questions
                </h2>
                <p className={`${LEAD} mt-5 text-black/76`}>
                  We keep the process simple and transparent. Share the goal,
                  and we will reply with a clear plan, trade-offs, and the
                  fastest sensible next step.
                </p>
                <div className="mt-8">
                  <Link href="/faq" className={SECONDARY_BUTTON}>
                    Read All FAQs
                  </Link>
                </div>
              </div>

              <div className="liquid-glass rounded-[32px] p-6 lg:p-8">
                <ServicesAccordion />
              </div>
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="pb-20 lg:pb-24">
            <div className="global-container px-4">
              <div className="mx-auto max-w-3xl text-center">
                <p className={LABEL}>
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  Testimonials
                </p>
                <h2 className={`${H2} mt-5 text-black`}>
                  What clients say about working with Devibi
                </h2>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={testimonial.name}
                    className="liquid-glass h-full rounded-[28px] p-6 lg:p-8"
                  >
                    <div className="font-dmSans text-[40px] leading-none text-colorOrangyRed">
                      &ldquo;
                    </div>
                    <p className={`${BODY} mt-4 text-black/76`}>
                      {testimonial.quote}
                    </p>
                    <div className="mt-8 border-t border-black/8 pt-5">
                      <p className="font-raleway text-[22px] font-bold leading-[1.15] text-black">
                        {testimonial.name}
                      </p>
                      <p className="mt-2 text-[15px] text-black/58">
                        {testimonial.role}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <JsonLd id="ld-organization" data={orgLD} />
        <JsonLd id="ld-website" data={websiteLD} />
        <JsonLd id="ld-breadcrumb" data={breadcrumb} />
        <JsonLd id="ld-services-itemlist" data={jsonLd} />
        <JsonLd id="ld-services-faq" data={servicesFaqJsonLd} />
      </main>
      <Footer_01 />
    </>
  );
}

export default Services;
