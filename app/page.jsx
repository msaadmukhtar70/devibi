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
  "button clay-btn inline-flex items-center justify-center px-8 py-4 font-dmSans text-[16px] font-bold";
const SECONDARY_BUTTON =
  "button clay-btn-secondary inline-flex items-center justify-center px-8 py-4 font-dmSans text-[16px] font-bold";
const SECONDARY_DARK_BUTTON =
  "button clay-btn-secondary inline-flex items-center justify-center px-8 py-4 font-dmSans text-[16px] font-bold";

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
    title: "SaaS Startups",
    body:
      "Custom web applications to help you scale fast. Build, launch, and grow your user base with robust software.",
    href: "/solutions/saas-founders",
    linkLabel: "SaaS Development →",
    accent: "01",
  },
  {
    title: "Law Firms",
    body:
      "Secure client portals and AI tools. Automate intake and document management efficiently.",
    href: "/solutions/law-firms",
    linkLabel: "Legal Software →",
    accent: "02",
  },
  {
    title: "Real Estate",
    body:
      "Custom property platforms and CRM integrations built specifically for how your agents work.",
    href: "/solutions/real-estate",
    linkLabel: "Property Apps →",
    accent: "03",
  },
  {
    title: "Accounting",
    body:
      "Client dashboards and automated reporting tools. Save hours on manual tasks with smart integrations.",
    href: "/solutions/accounting-firms",
    linkLabel: "Finance Tools →",
    accent: "04",
  },
];

const services = [
  {
    title: "Web Development",
    body:
      "Custom web applications built from scratch. Fast, secure, and scalable solutions for your business.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    body:
      "Native iOS and Android apps. Intuitive design, excellent performance, and modern features.",
    href: "/services/mobile-app-development",
  },
  {
    title: "Custom Software",
    body:
      "Tailored internal tools and portals to streamline your operations and improve team efficiency.",
    href: "/services/mvp-sprint",
  },
  {
    title: "AI Integration",
    body:
      "Implement practical AI features into your existing products to automate tasks and add value.",
    href: "/services/practical-ai",
  },
  {
    title: "Product Strategy",
    body:
      "We help you define your software roadmap, validate ideas, and plan your next big launch.",
    href: "/services/launch-blueprint",
  },
  {
    title: "UI/UX Design",
    body:
      "User-centric design that looks great and functions perfectly. Boost engagement and conversions.",
    href: "/services/activation-lift",
  },
];

const processSteps = [
  {
    title: "1. Planning",
    body:
      "Clear goals, technical architecture, and project milestones defined upfront.",
  },
  {
    title: "2. UI/UX Design",
    body:
      "Creating modern, vibrant, and accessible interfaces tailored to your brand.",
  },
  {
    title: "3. Development",
    body:
      "Clean, scalable code built using the latest web and mobile frameworks.",
  },
  {
    title: "4. Testing",
    body:
      "Rigorous quality assurance to ensure everything works flawlessly across devices.",
  },
  {
    title: "5. Deployment",
    body:
      "Smooth launch process with ongoing support and monitoring included.",
  },
];

export default function Home() {
  return (
    <div className="page-wrapper relative z-[1] bg-colorLinenRuffle">
      <Header_01 />

      <main className="main-wrapper relative overflow-hidden">
        <section className="relative overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32 xl:pb-32 xl:pt-40">
          <div className="clay-shape clay-shape-orange right-[-60px] top-12 h-[260px] w-[260px] lg:h-[360px] lg:w-[360px]" />
          <div className="clay-shape clay-shape-orange left-[-40px] bottom-12 h-[180px] w-[180px] lg:h-[240px] lg:w-[240px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className="clay-card inline-flex items-center gap-2 rounded-full px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70 font-bold">
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  Modern Software Agency
                </div>
                <h1 className={`${H1} mt-6 max-w-[12ch] text-black`}>
                  Custom <span className="text-colorOrangyRed">Software</span> & Mobile <span className="text-colorOrangyRed">Apps</span>
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80 font-medium`}>
                  We build <span className="font-bold text-black">scalable web apps</span> and <span className="font-bold text-black">native mobile apps</span> for startups and established businesses. Clean code, beautiful design, and fast delivery.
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
                      className="clay-card rounded-[22px] px-5 py-4 font-dmSans text-[15px] font-semibold leading-[1.7] text-black shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.1)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="clay-card rounded-[32px] p-5 lg:p-6">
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
            <div className="clay-card rounded-[28px] px-6 py-8 lg:px-10">
              <p className="text-center font-dmSans text-[16px] leading-[1.7] text-colorCodGray">
                Trusted by UK businesses and founders
              </p>
              <div className="clay-divider mt-6" />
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
                  className="jos clay-card relative rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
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
          <div className="clay-shape clay-shape-orange right-8 top-10 h-[180px] w-[180px]" />
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="who-we-work-with-heading" className={H2}>
                Industries We <span className="text-colorOrangyRed">Serve</span>
              </h2>
              <p className={`${LEAD} mt-4 font-medium`}>
                We deliver <span className="font-bold text-black">specialized software solutions</span> tailored to the unique needs of these core industries.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {audiences.map((audience, index) => (
                <article
                  key={audience.title}
                  className="jos clay-card rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8"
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
          <div className="clay-shape clay-shape-orange left-[-60px] top-12 h-[240px] w-[240px]" />
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="what-we-build-heading" className={`${H2} text-white`}>
                Our <span className="text-colorOrangyRed">Services</span>
              </h2>
              <p className="mt-4 font-dmSans text-[18px] leading-[1.7] text-white/78 font-medium">
                End-to-end development services. From <span className="font-bold text-white">design to deployment</span>, we&apos;ve got you covered.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="jos clay-card-dark rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8"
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
                Our <span className="text-colorOrangyRed">Process</span>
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
                      <article className="clay-card flex h-full flex-col rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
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
                      <article className="clay-card flex h-full flex-col rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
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
          <div className="clay-shape clay-shape-orange right-[-80px] bottom-0 h-[260px] w-[260px]" />
          <div className="global-container px-4">
            <div className="clay-card-dark rounded-[32px] p-8 lg:p-12 xl:p-16">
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

                <div className="clay-card rounded-[26px] p-4">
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
