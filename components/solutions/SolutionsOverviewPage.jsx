import Link from "next/link";
import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import PageBreadcrumb from "@/components/solutions/PageBreadcrumb";
import {
  SOLUTIONS,
  getSolutionsIndexBreadcrumbItems,
  getSolutionsIndexBreadcrumbJsonLd,
  getSolutionsIndexItemListJsonLd,
} from "@/lib/solutions";

const H1 =
  "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const H3 =
  "font-raleway text-[22px] font-bold leading-tight sm:text-[24px] lg:text-[28px]";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const BODY = "font-dmSans text-[16px] leading-[1.7] text-colorCodGray";
const LABEL =
  "font-dmSans text-[13px] font-semibold uppercase tracking-[0.12em] text-colorCodGray/70";
const PRIMARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";
const SECONDARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-transparent px-8 py-4 font-dmSans text-[16px] text-black after:bg-black hover:text-white";

const solutionSignals = [
  "✓ 4 specialist audiences",
  "✓ Weekly working demos",
  "✓ Fixed-price delivery options",
];

const engagementModels = [
  {
    title: "Validate the opportunity",
    body: "Use a Launch Blueprint to stress-test the problem, narrow the scope, and leave with a practical roadmap.",
    href: "/services/launch-blueprint",
  },
  {
    title: "Build the product or workflow",
    body: "Move into a focused build phase with senior design and engineering across web, mobile, and internal tooling.",
    href: "/services",
  },
  {
    title: "Layer in practical AI",
    body: "Add AI where it reduces admin, accelerates delivery, or improves client experience without adding unnecessary complexity.",
    href: "/services/practical-ai",
  },
];

export default function SolutionsOverviewPage() {
  return (
    <>
      <JsonLd id="ld-solutions-breadcrumb" data={getSolutionsIndexBreadcrumbJsonLd()} />
      <JsonLd id="ld-solutions-itemlist" data={getSolutionsIndexItemListJsonLd()} />

      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle font-dmSans">
        <section className="relative overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32 xl:pt-36">
          <div className="liquid-orb liquid-orb-orange right-[-70px] top-12 h-[260px] w-[260px] lg:h-[340px] lg:w-[340px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-8 h-[180px] w-[180px] lg:h-[220px] lg:w-[220px]" />

          <div className="global-container px-4">
            <PageBreadcrumb items={getSolutionsIndexBreadcrumbItems()} />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <p className={LABEL}>Solutions</p>
                <h1 className={`${H1} mt-4 max-w-[13ch] text-black`}>
                  AI-powered software for UK founders and specialist firms
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  We build custom software for four audiences where speed, clarity, and workflow fit really matter:
                  SaaS founders, law firms, estate agents, and accounting firms. Explore the vertical that matches your team and see how we help.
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
                  {solutionSignals.map((item) => (
                    <li
                      key={item}
                      className="liquid-glass rounded-[22px] px-5 py-4 font-dmSans text-[15px] leading-[1.7] text-black"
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
                    Where we focus
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Built for
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        Founders and specialist firms
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Workflows where off-the-shelf software misses the details that actually matter.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Delivery rhythm
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          Weekly demos
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Working software shown consistently, not vague progress updates.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Starting point
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Clear scope
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Practical routes into MVPs, internal tools, or focused AI pilots.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {SOLUTIONS.map((solution, index) => (
                          <div
                            key={solution.slug}
                            className="rounded-[18px] bg-white/72 px-4 py-4 ring-1 ring-black/8"
                          >
                            <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                              0{index + 1}
                            </p>
                            <p className="mt-2 font-raleway text-[20px] font-bold leading-[1.15] text-black">
                              {solution.navTitle}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20 lg:py-28" aria-labelledby="solutions-grid-heading">
          <div className="global-container px-4">
            <div className="jos max-w-3xl" data-jos_animation="fade-up">
              <p className={LABEL}>Where we focus</p>
              <h2 id="solutions-grid-heading" className={`${H2} mt-3 text-black`}>
                Who we build for
              </h2>
              <p className={`${BODY} mt-4 max-w-2xl text-black/74`}>
                Each page below goes deeper on the problems we solve, what we build, and the services we use to get there.
              </p>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SOLUTIONS.map((solution, index) => (
                <li
                  key={solution.slug}
                  className="jos"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <article className="liquid-glass h-full rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-3">
                        <span className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                          0{index + 1}
                        </span>
                        <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/42">
                          {solution.navTitle}
                        </span>
                      </div>
                    </div>

                    <h3 className={`${H3} mt-6 text-black`}>{solution.metaTitle}</h3>
                    <p className={`${BODY} mt-4 text-black/74`}>{solution.overviewDescription}</p>

                    <ul className="mt-6 space-y-3">
                      {solution.overviewHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-2 w-2 rounded-full bg-colorOrangyRed"
                          />
                          <span className={`${BODY} text-black/74`}>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/solutions/${solution.slug}`}
                      className="mt-8 inline-flex items-center gap-2 font-dmSans text-[15px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                    >
                      Learn more
                      <span className="sr-only"> about {solution.navTitle.toLowerCase()}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative pb-20 lg:pb-28" aria-labelledby="solutions-engagement-heading">
          <div className="global-container px-4">
            <div className="jos max-w-3xl" data-jos_animation="fade-up">
              <p className={LABEL}>How we engage</p>
              <h2 id="solutions-engagement-heading" className={`${H2} mt-3 text-black`}>
                Common ways we help teams move forward
              </h2>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {engagementModels.map((item, index) => (
                <li
                  key={item.title}
                  className="jos"
                  data-jos_animation="fade-up"
                  data-jos_delay={`${index * 0.1}`}
                >
                  <article className="liquid-glass h-full rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
                    <div className="flex items-center gap-3">
                      <span className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                        0{index + 1}
                      </span>
                      <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/42">
                        Approach
                      </span>
                    </div>
                    <h3 className={`${H3} mt-5 text-black`}>{item.title}</h3>
                    <p className={`${BODY} mt-4 text-black/74`}>{item.body}</p>
                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-2 font-dmSans text-[15px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                    >
                      Explore
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative pb-28 lg:pb-36" aria-labelledby="solutions-cta-heading">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-0 h-[220px] w-[220px]" />
          <div className="global-container px-4">
            <div className="liquid-glass rounded-[32px] p-6 lg:p-8 xl:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <p className={LABEL}>Next step</p>
                  <h2 id="solutions-cta-heading" className={`${H2} mt-3 text-black`}>
                    Not sure which solution fits?
                  </h2>
                  <p className="mt-6 font-dmSans text-[18px] leading-[1.7] text-black/78">
                    We can help you choose the right starting point, whether that means an MVP, an internal workflow tool, or an AI pilot.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Book a Free Call
                  </Link>
                  <Link href="/pricing" className={SECONDARY_BUTTON}>
                    See Pricing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer_01 />
    </>
  );
}
