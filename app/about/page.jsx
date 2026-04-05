import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLD, webPageLD } from "@/lib/jsonld";

export const revalidate = 86400;
export const dynamic = "error";

export const metadata = {
  title: "About Devibi — Web and Mobile App Development Agency UK",
  description:
    "Devibi is a UK-registered web and mobile app development agency. Senior team, fixed-price sprints, weekly demos. We build AI-powered apps for UK businesses.",
  alternates: { canonical: "https://www.devibi.com/about" },
  openGraph: {
    title: "About Devibi — Web and Mobile App Development Agency UK",
    description:
      "Devibi is a UK-registered web and mobile app development agency. Senior team, fixed-price sprints, weekly demos. We build AI-powered apps for UK businesses.",
    url: "https://www.devibi.com/about",
    siteName: "Devibi",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Devibi — Web and Mobile App Development Agency UK",
    description:
      "Devibi is a UK-registered web and mobile app development agency. Senior team, fixed-price sprints, weekly demos. We build AI-powered apps for UK businesses.",
  },
};

const H1 =
  "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const H3 =
  "font-raleway text-[22px] font-bold leading-tight sm:text-[24px] lg:text-[28px]";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const BODY = "font-dmSans text-[16px] leading-[1.7] text-colorCodGray";

const aboutSignals = [
  "✓ UK Registered Company",
  "✓ Senior-Only Team",
  "✓ Weekly Working Demos",
];

const differenceParagraphs = [
  "Most development agencies give you a junior team, a project manager who speaks in jargon and updates every two weeks — if you're lucky.",
  "We work differently.",
  "Every project is handled by senior developers and designers from day one. You get weekly working demos, direct access to the people building your product and a fixed price so you know exactly what you're paying before we start.",
  "We're registered in Northern Ireland and work with clients across the UK.",
];

const differentiators = [
  {
    title: "Senior-only team",
    body:
      "No juniors. No handoffs mid-project. The same people who scope your project build it.",
  },
  {
    title: "Weekly working demos",
    body:
      "Every week you see working software — not a status update, not a slide deck. Actual progress.",
  },
  {
    title: "Fixed-price sprints",
    body:
      "You know the cost before we start. Scope is defined, agreed and protected.",
  },
];

export default function About() {
  const pageJsonLd = webPageLD({
    canonical: "/about",
    title: "About Devibi — Web and Mobile App Development Agency UK",
    description:
      "Devibi is a UK-registered web and mobile app development agency. Senior team, fixed-price sprints, weekly demos. We build AI-powered apps for UK businesses.",
    type: "AboutPage",
  });

  const breadcrumbJsonLd = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "About Devibi", item: "/about" },
  ]);

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle font-dmSans">
        <Breadcrumb
          title="About Devibi"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "About Devibi" },
          ]}
        />

        <section className="relative overflow-hidden bg-colorLinenRuffle pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-80px] top-10 h-[280px] w-[280px]" />
          <div className="liquid-orb liquid-orb-orange left-[-20px] bottom-0 h-[240px] w-[240px]" />
          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 font-dmSans text-[13px] font-semibold uppercase tracking-[0.12em] text-black/70">
                    <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                    UK-Registered Web and Mobile App Development Agency
                  </p>
                  <h1 className={`${H1} mt-5 text-black`}>About Devibi</h1>
                  <p className="mt-6 max-w-2xl font-dmSans text-[18px] leading-[1.7] text-black/80">
                    We&apos;re a senior-only web and mobile app development agency registered
                    in the UK. We build AI-powered web apps and mobile apps for SaaS founders,
                    law firms, estate agents and accounting firms across the United Kingdom.
                  </p>

                  <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {aboutSignals.map((item) => (
                      <li
                        key={item}
                        className="liquid-glass rounded-[22px] px-5 py-4 font-dmSans text-[15px] leading-[1.7] text-black"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="liquid-glass rounded-[32px] p-5 lg:p-6">
                <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(255,246,242,0.88))] p-6 ring-1 ring-black/10 lg:p-8">
                  <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-colorOrangyRed/10 blur-2xl" />
                  <div className="rounded-full bg-white/80 px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70 backdrop-blur-sm">
                    Built for accountability
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Registered in
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        Northern Ireland
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Working with clients across the United Kingdom.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Team model
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          Senior-only
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Direct access to the people building your product.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Working rhythm
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Weekly demos
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Real progress shown every single week.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20 lg:py-32" aria-labelledby="about-difference-heading">
          <div className="liquid-orb liquid-orb-orange left-[-50px] top-20 h-[220px] w-[220px]" />
          <div className="global-container px-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="liquid-glass rounded-[30px] p-6 lg:sticky lg:top-28 lg:p-8">
                <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                  Our approach
                </p>
                <h2 id="about-difference-heading" className={`${H2} mt-4 text-black`}>
                  What Makes Us Different
                </h2>
                <p className={`${LEAD} mt-5 text-black/78`}>
                  Clear scope, direct communication and working software every single week.
                </p>
              </div>

              <div className="space-y-4">
                {differenceParagraphs.map((paragraph, index) => (
                  <article
                    key={paragraph}
                    className="liquid-glass rounded-[26px] p-6 lg:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full bg-colorOrangyRed/12 px-3 font-dmSans text-[12px] font-semibold tracking-[0.12em] text-colorOrangyRed">
                        0{index + 1}
                      </span>
                      <p
                        className={`${index === 1 ? "font-raleway text-[28px] font-bold leading-[1.15] text-black" : LEAD} text-black/82`}
                      >
                        {paragraph}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="liquid-divider mt-14" />

            <ul className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {differentiators.map((item, index) => (
                <li
                  key={item.title}
                  className="jos"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <article className="liquid-glass h-full rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                        0{index + 1}
                      </p>
                      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(25,25,25,0.04),rgba(254,51,10,0.22),rgba(25,25,25,0.04))]" />
                    </div>
                    <h3 className={`${H3} mt-5 text-black`}>{item.title}</h3>
                    <p className={`${BODY} mt-4 text-black/72`}>{item.body}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <JsonLd id="ld-about" data={pageJsonLd} />
        <JsonLd id="ld-breadcrumb-about" data={breadcrumbJsonLd} />
      </main>
      <Footer_01 />
    </>
  );
}
