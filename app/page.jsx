export const revalidate = 86400;
export const dynamic = "error";

export const metadata = {
  title: "Web and Mobile App Development Agency UK | Devibi",
  description:
    "Devibi is a UK-registered web and mobile app development agency. We build AI-powered web apps and mobile apps for SaaS founders, law firms, estate agents and accounting firms.",
  alternates: { canonical: "https://www.devibi.com/" },
  openGraph: {
    title: "Web and Mobile App Development Agency UK | Devibi",
    description:
      "Devibi is a UK-registered web and mobile app development agency. We build AI-powered web apps and mobile apps for SaaS founders, law firms, estate agents and accounting firms.",
    url: "https://www.devibi.com/",
    siteName: "Devibi",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web and Mobile App Development Agency UK | Devibi",
    description:
      "Devibi is a UK-registered web and mobile app development agency. We build AI-powered web apps and mobile apps for SaaS founders, law firms, estate agents and accounting firms.",
  },
};

import Image from "next/image";
import Link from "next/link";
import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import BrandSlider from "@/components/BrandSlider";
import JsonLd from "@/components/seo/JsonLd";
import { orgLD } from "@/lib/jsonld";

const H1 =
  "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[64px] xl:text-[80px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const H3 =
  "font-raleway text-[22px] font-bold leading-tight sm:text-[24px] lg:text-[28px]";
const BODY = "font-dmSans text-[16px] leading-[1.7] text-colorCodGray";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const PRIMARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-colorOrangyRed bg-colorOrangyRed px-8 py-4 font-dmSans text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(254,51,10,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(254,51,10,0.35)] after:bg-black hover:border-black hover:text-white";
const SECONDARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-transparent px-8 py-4 font-dmSans text-[16px] font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(25,25,25,0.15)] after:bg-black hover:text-white";
const SECONDARY_DARK_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-white bg-transparent px-8 py-4 font-dmSans text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(255,255,255,0.15)] after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";

const trustItems = [
  "✓ UK Registered Company",
  "✓ Fixed-Price Sprints from £8k",
  "✓ Weekly Working Demos",
];

const stats = [
  { value: "150+", label: "Projects delivered" },
  { value: "97%", label: "On-time delivery" },
  { value: "8 weeks", label: "Average time to MVP" },
  { value: "62%", label: "Work from referrals" },
];

const audiences = [
  {
    title: "For SaaS Founders",
    body:
      "You have an idea or a product that isn't growing fast enough. We help you build, launch and activate — so users don't just sign up, they stick around.",
    href: "/solutions/saas-founders",
    linkLabel: "Learn more about SaaS development →",
    accent: "01",
  },
  {
    title: "For Law Firms",
    body:
      "Client intake still runs on email. Documents still get lost. We build the web apps and AI tools that fix that — without the six-figure price tag.",
    href: "/solutions/law-firms",
    linkLabel: "Learn more about legal web apps →",
    accent: "02",
  },
  {
    title: "For Estate Agents",
    body:
      "Off-the-shelf CRMs don't fit how your agency works. We build custom property web apps and mobile apps that do.",
    href: "/solutions/real-estate",
    linkLabel: "Learn more about property software →",
    accent: "03",
  },
  {
    title: "For Accounting Firms",
    body:
      "Your team spends too many hours on work that software should handle. We build the AI tools and client portals that give that time back.",
    href: "/solutions/accounting-firms",
    linkLabel: "Learn more about accounting software →",
    accent: "04",
  },
];

const services = [
  {
    title: "MVP Sprint",
    body:
      "From validated idea to working product in 8–12 weeks. Fixed price. No scope creep.",
    href: "/services/mvp-sprint",
  },
  {
    title: "Web App Development",
    body:
      "Custom web apps built to your exact requirements. Not a template. Not a compromise.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    body:
      "iOS and Android apps that work the way your users expect. Native performance, modern design.",
    href: "/services/mobile-app-development",
  },
  {
    title: "Practical AI Pilot",
    body:
      "AI built into your product or workflow in 6–10 weeks. Practical use cases, measurable ROI.",
    href: "/services/practical-ai",
  },
  {
    title: "Launch Blueprint",
    body:
      "Not sure where to start? We'll define your product, validate your assumptions and scope the build — in 7 days.",
    href: "/services/launch-blueprint",
  },
  {
    title: "Activation Lift",
    body:
      "Already live but users aren't activating? We diagnose the problem and fix it with data.",
    href: "/services/activation-lift",
  },
];

const processSteps = [
  {
    title: "Step 1 — Discovery",
    body:
      "We start by understanding your business, your users and what success actually looks like. No assumptions.",
  },
  {
    title: "Step 2 — Design",
    body:
      "Wireframes, prototypes and a UI your users will understand from day one. Signed off before a line of code is written.",
  },
  {
    title: "Step 3 — Build",
    body:
      "Weekly working demos so you see progress every single week. No disappearing for months.",
  },
  {
    title: "Step 4 — Test",
    body:
      "QA across devices, browsers and edge cases before anything goes near your users.",
  },
  {
    title: "Step 5 — Launch",
    body:
      "We handle the deployment, monitor the go-live and stay available for the first two weeks post-launch.",
  },
];

export default function Home() {
  return (
    <div className="page-wrapper relative z-[1] bg-colorLinenRuffle">
      <Header_01 />

      <main className="main-wrapper relative overflow-hidden">
        <section className="relative overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32 xl:pb-32 xl:pt-40">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-12 h-[260px] w-[260px] lg:h-[360px] lg:w-[360px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-12 h-[180px] w-[180px] lg:h-[240px] lg:w-[240px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70">
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  UK Web and Mobile App Development Agency
                </div>
                <h1 className={`${H1} mt-6 max-w-[12ch] text-black`}>
                  Web and Mobile Apps Built <span className="text-colorOrangyRed">Properly</span>, Delivered <span className="text-colorOrangyRed">Fast</span>
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  We&apos;re a UK-registered web and mobile app development agency. We build
                  <span className="font-semibold text-black"> AI-powered web apps</span> and <span className="font-semibold text-black">mobile apps</span> for SaaS founders, law firms, estate
                  agents and accounting firms. <span className="font-semibold text-black">Fixed-price sprints. Weekly demos. No surprises.</span>
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Start a Project
                  </Link>
                  <Link href="/portfolio" className={SECONDARY_BUTTON}>
                    See Our Work
                  </Link>
                </div>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {trustItems.map((item) => (
                    <li
                      key={item}
                      className="liquid-glass rounded-[22px] px-5 py-4 font-dmSans text-[15px] font-semibold leading-[1.7] text-black shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.1)]"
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
                    Built for outcomes
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Delivery model
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        Fixed-price sprints
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Clear scope, weekly working demos, and no dead time between decisions and delivery.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Weekly visibility
                        </p>
                        <p className="mt-3 font-raleway text-[30px] font-bold leading-none text-colorOrangyRed">
                          100%
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Working software shown every week.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Average time to MVP
                        </p>
                        <p className="mt-3 font-raleway text-[30px] font-bold leading-none text-colorOrangyRed">
                          8 weeks
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Fast enough to launch without rushing the foundations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16 lg:pb-20">
          <div className="global-container px-4">
            <div className="liquid-glass rounded-[28px] px-6 py-8 lg:px-10">
              <p className="text-center font-dmSans text-[16px] leading-[1.7] text-colorCodGray">
                Trusted by UK businesses and founders
              </p>
              <div className="liquid-divider mt-6" />
              <div className="mt-8">
                <BrandSlider />
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-24">
          <div className="global-container px-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => (
                <article
                  key={stat.label}
                  className="jos liquid-glass relative rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <span className="absolute right-5 top-5 h-3 w-3 rounded-full bg-colorOrangyRed/70" />
                  <p className="font-raleway text-[34px] font-bold leading-tight text-black lg:text-[44px]">
                    {stat.value}
                  </p>
                  <p className={`${BODY} mt-3`}>{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 lg:py-32" aria-labelledby="who-we-work-with-heading">
          <div className="liquid-orb liquid-orb-orange right-8 top-10 h-[180px] w-[180px]" />
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="who-we-work-with-heading" className={H2}>
                Who We <span className="text-colorOrangyRed">Work With</span>
              </h2>
              <p className={`${LEAD} mt-4`}>
                We specialise in four areas. If you&apos;re in one of them, we <span className="font-semibold text-black">already know
                your problems well.</span>
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {audiences.map((audience, index) => (
                <article
                  key={audience.title}
                  className="jos liquid-glass rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`${H3} max-w-[16ch]`}>{audience.title}</h3>
                    <span className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-colorOrangyRed">
                      {audience.accent}
                    </span>
                  </div>
                  <p className={`${BODY} mt-5 max-w-[54ch]`}>{audience.body}</p>
                  <Link
                    href={audience.href}
                    className="group mt-8 inline-flex items-center gap-2 font-dmSans text-[15px] font-medium text-black transition-all duration-300 hover:text-colorOrangyRed"
                  >
                    {audience.linkLabel.replace('→', '')}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-black py-20 text-white lg:py-32" aria-labelledby="what-we-build-heading">
          <div className="liquid-orb liquid-orb-orange left-[-60px] top-12 h-[240px] w-[240px]" />
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="what-we-build-heading" className={`${H2} text-white`}>
                What We <span className="text-colorOrangyRed">Build</span>
              </h2>
              <p className="mt-4 font-dmSans text-[18px] leading-[1.7] text-white/78">
                From initial concept to live product — we cover <span className="font-semibold text-white">every stage</span> of web and
                mobile app development.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="jos liquid-glass-dark rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`${H3} text-white`}>
                      <Link href={service.href} className="inline-flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-colorOrangyRed">
                        {service.title}
                      </Link>
                    </h3>
                    <span className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/45">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-white/75">
                    {service.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 lg:py-32" aria-labelledby="how-it-works-heading">
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="how-it-works-heading" className={H2}>
                How It <span className="text-colorOrangyRed">Works</span>
              </h2>
            </div>

            <div className="mt-12 space-y-6">
              <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
                {processSteps.slice(0, 3).map((step, index) => {
                  const stepNumber = index + 1;
                  const isLastInRow = index === 2;

                  return (
                    <li
                      key={step.title}
                      className="jos relative"
                      data-jos_animation="fade-up"
                      data-jos_delay={`${index * 0.1}`}
                    >
                      <article className="liquid-glass flex h-full flex-col rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-raleway text-[30px] font-bold leading-none text-colorOrangyRed">
                            0{stepNumber}
                          </p>
                          <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/55">
                            {stepNumber === 1 ? "Start" : "Step"}
                          </span>
                        </div>
                        <h3 className={`${H3} mt-4`}>{step.title}</h3>
                        <p className={`${BODY} mt-3`}>{step.body}</p>
                      </article>

                      {!isLastInRow ? (
                        <div className="absolute -right-4 top-1/2 z-[1] hidden -translate-y-1/2 xl:flex">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-colorOrangyRed text-white shadow-[0_12px_24px_rgba(254,51,10,0.2)]">
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="m15 8 4 4-4 4" />
                            </svg>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>

              <div className="hidden justify-center xl:flex">
                <div className="flex items-center gap-3 rounded-full bg-white/70 px-4 py-2 ring-1 ring-black/10">
                  <span className="font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/50">
                    Continue
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-colorOrangyRed"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14" />
                    <path d="m8 15 4 4 4-4" />
                  </svg>
                </div>
              </div>

              <ol
                start={4}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 md:justify-center xl:mx-auto xl:max-w-[900px] xl:gap-6"
              >
                {processSteps.slice(3).map((step, index) => {
                  const stepNumber = index + 4;
                  const isLast = stepNumber === 5;

                  return (
                    <li
                      key={step.title}
                      className="jos relative"
                      data-jos_animation="fade-up"
                      data-jos_delay={`${(index + 3) * 0.1}`}
                    >
                      <article className="liquid-glass flex h-full flex-col rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-raleway text-[30px] font-bold leading-none text-colorOrangyRed">
                            0{stepNumber}
                          </p>
                          <span className="rounded-full border border-black/10 bg-white/70 px-3 py-1 font-dmSans text-[12px] uppercase tracking-[0.12em] text-black/55">
                            {isLast ? "Finish" : "Step"}
                          </span>
                        </div>
                        <h3 className={`${H3} mt-4`}>{step.title}</h3>
                        <p className={`${BODY} mt-3`}>{step.body}</p>
                      </article>

                      {!isLast ? (
                        <div className="absolute -right-4 top-1/2 z-[1] hidden -translate-y-1/2 md:flex">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-colorOrangyRed text-white shadow-[0_12px_24px_rgba(254,51,10,0.2)]">
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="m15 8 4 4-4 4" />
                            </svg>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-black py-20 text-white lg:py-32" aria-labelledby="home-cta-heading">
          <div className="liquid-orb liquid-orb-orange right-[-80px] bottom-0 h-[260px] w-[260px]" />
          <div className="global-container px-4">
            <div className="liquid-glass-dark rounded-[32px] p-8 lg:p-12 xl:p-16">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
                <div>
                  <h2 id="home-cta-heading" className={`${H2} text-white`}>
                    Ready to Build Something That Works?
                  </h2>
                  <p className="mt-4 max-w-2xl font-dmSans text-[18px] leading-[1.7] text-white/80">
                    Tell us what you&apos;re trying to build. We&apos;ll tell you how we&apos;d
                    approach it, how long it would take and what it would cost. No
                    commitment required.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="/contact" className={PRIMARY_BUTTON}>
                      Book a Free 30-Minute Call
                    </Link>
                    <Link href="/portfolio" className={SECONDARY_DARK_BUTTON}>
                      See Our Work
                    </Link>
                  </div>
                </div>

                <div className="liquid-glass rounded-[26px] p-4">
                  <Image
                    src="/assets/img_placeholder/th-1/about-contact-img.jpg"
                    alt="Devibi team planning a software project together"
                    width={720}
                    height={560}
                    className="h-full w-full rounded-[20px] object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer_01 />
      <JsonLd id="ld-home-organization" data={orgLD} />
    </div>
  );
}
