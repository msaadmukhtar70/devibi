"use client";

import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CaseStudyCard from "@/components/portfolio/CaseStudyCard";
import JsonLd from "@/components/JsonLd";

export default function PortfolioClient({ cases }) {
  const H1 =
    "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]";
  const H2 =
    "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
  const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
  const BODY = "font-dmSans text-[16px] leading-[1.7] text-colorCodGray";
  const LABEL =
    "font-dmSans text-[13px] font-semibold uppercase tracking-[0.12em] text-colorCodGray/70";

  const PRIMARY_BUTTON =
    "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";
  const SECONDARY_BUTTON =
    "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-transparent px-8 py-4 font-dmSans text-[16px] text-black after:bg-black hover:text-white";
  const SHOW_MORE_BUTTON =
    "button inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/80 px-5 py-3 font-dmSans text-[14px] font-semibold text-black shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-all hover:border-black/20 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]";

  const TABS = useMemo(
    () => [
      { key: "all", label: "All" },
      { key: "web", label: "Web" },
      { key: "app", label: "Apps" },
      { key: "branding", label: "Branding" },
      { key: "ai", label: "AI/ML" },
      { key: "platform", label: "Platform" },
    ],
    []
  );

  const inferCategories = (c) => {
    const haystack = [
      c.title,
      c.tagline,
      c.summary,
      c.overview,
      c.industry,
      ...(c.services || []),
      ...(c.tech || []),
      ...(c.tags || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const derived = new Set(Array.isArray(c.cats) ? c.cats : []);

    if (
      /\b(web|website|portal|dashboard|frontend|vue|react|inertia)\b/.test(haystack)
    ) {
      derived.add("web");
    }

    if (
      /\b(app|mobile|ios|android)\b/.test(haystack)
    ) {
      derived.add("app");
    }

    if (
      /\b(ai|ml|machine learning|predictive|analytics|intelligence)\b/.test(haystack)
    ) {
      derived.add("ai");
    }

    if (
      /\b(platform|saas|multi-tenant|enterprise platform)\b/.test(haystack)
    ) {
      derived.add("platform");
    }

    if (
      /\b(brand|branding|identity)\b/.test(haystack)
    ) {
      derived.add("branding");
    }

    return [...derived];
  };

  const [activeTab, setActiveTab] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const safeCases = useMemo(
    () =>
      (cases || []).map((c) => ({
        ...c,
        cats: inferCategories(c),
        _href: c.href || (c.slug ? `/portfolio/${c.slug}` : "#"),
        _img: c.img || c.heroImage || "",
        _title: c.title || "Case study",
      })),
    [cases]
  );

  const counts = useMemo(() => {
    const base = { all: safeCases.length };
    for (const t of TABS.filter((t) => t.key !== "all")) base[t.key] = 0;
    for (const c of safeCases) {
      for (const k of c.cats) if (k in base) base[k] += 1;
    }
    return base;
  }, [TABS, safeCases]);

  const visibleTabs = useMemo(
    () => TABS.filter((tab) => tab.key === "all" || (counts[tab.key] ?? 0) > 0),
    [TABS, counts]
  );

  const filtered = useMemo(() => {
    if (activeTab === "all") return safeCases;
    return safeCases.filter((c) => c.cats.includes(activeTab));
  }, [activeTab, safeCases]);

  const portfolioStats = useMemo(() => {
    const aiCases = safeCases.filter((c) => c.cats.includes("ai")).length;
    const industries = new Set(
      safeCases.map((c) => c.industry).filter(Boolean)
    ).size;
    return {
      total: safeCases.length,
      aiCases,
      industries,
    };
  }, [safeCases]);

  useEffect(() => setVisibleCount(6), [activeTab]);

  const remaining = Math.max(filtered.length - visibleCount, 0);
  const tabPanelId = "portfolio-cards";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Devibi Portfolio",
    description:
      "Case studies showing how we help B2B SaaS founders launch and scale revenue-ready products. See the outcomes, timelines, and tech stacks.",
    mainEntity: filtered.map((c) => ({
      "@type": "CreativeWork",
      name: c._title,
      url: c._href,
      image: c._img || undefined,
      about: Array.isArray(c.tags) ? c.tags : undefined,
      headline: c._title,
    })),
  };

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle">
        <JsonLd data={jsonLd} />

        <Breadcrumb
          title="Our Portfolio"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Portfolio" },
          ]}
        />

        <section className="relative overflow-hidden pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-10 h-[260px] w-[260px] lg:h-[340px] lg:w-[340px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-8 h-[180px] w-[180px] lg:h-[220px] lg:w-[220px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <p className={LABEL}>Portfolio</p>
                <h1 className={`${H1} mt-4 max-w-[11ch] text-black`}>
                  Proof, not promises.
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  Browse our work to see how we help B2B SaaS founders launch and scale.
                  Each case study shows the outcome, the delivery shape, and the stack behind the build.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Start a Project
                  </Link>
                  <Link href="/pricing" className={SECONDARY_BUTTON}>
                    See Pricing
                  </Link>
                </div>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    `✓ ${portfolioStats.total} case studies`,
                    `✓ ${portfolioStats.industries} industries served`,
                    `✓ ${portfolioStats.aiCases} AI-led projects`,
                  ].map((item) => (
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
                    What you’ll see
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Case study format
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        Outcomes, timelines and stack
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Enough detail to understand how the project was shaped and what it delivered.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Focus
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          B2B software
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Products, platforms and internal tools built around real workflows.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Delivery style
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Senior-led
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Clear execution, practical technology choices, and weekly visibility.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Browse by
                      </p>
                      <p className="mt-2 font-raleway text-[24px] font-bold leading-tight text-black">
                        Web, apps, AI, platform work, and more.
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Use the filters below to move through the portfolio in the way that matches your project.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio-section" className="relative pb-28 lg:pb-36">
          <div className="global-container px-4">
            <div className="jos mb-8 lg:mb-10" data-jos_animation="fade">
              <div className="liquid-glass inline-flex flex-wrap items-center gap-2 rounded-[50px] px-2 py-2" role="tablist" aria-label="Portfolio filters">
                {visibleTabs.map((t) => {
                  const active = activeTab === t.key;
                  return (
                    <button
                      key={t.key}
                      onClick={() => setActiveTab(t.key)}
                      role="tab"
                      aria-selected={active}
                      aria-controls={tabPanelId}
                      className={[
                        "rounded-[999px] px-4 py-3 font-dmSans text-[13px] font-semibold uppercase tracking-[0.1em] transition-all",
                        active
                          ? "bg-black text-white"
                          : "bg-transparent text-black/62 hover:bg-white/70",
                      ].join(" ")}
                    >
                      {t.label}
                      {counts[t.key] !== undefined && (
                        <span
                          className={[
                            "ml-2 rounded-full px-2 py-0.5 text-[11px]",
                            active
                              ? "bg-white/20 text-white"
                              : "bg-black/5 text-black/70",
                          ].join(" ")}
                        >
                          {counts[t.key]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="jos mb-10 max-w-3xl" data-jos_animation="fade-up">
              <p className={LABEL}>Selected work</p>
              <h2 className={`${H2} mt-3 text-black`}>
                Recent case studies and platform builds
              </h2>
              <p className={`${BODY} mt-4 max-w-2xl text-black/74`}>
                Browse the work by category and open any case study for the fuller story, delivery scope, and implementation details.
              </p>
            </div>

            <ul
              id={tabPanelId}
              role="tabpanel"
              aria-live="polite"
              className="flex flex-col gap-8 lg:gap-10"
            >
              {filtered.slice(0, visibleCount).map((cs, i) => (
                <li
                  key={cs.id ?? cs.slug ?? cs._href ?? i}
                  className="jos"
                  data-jos_animation="fade-up"
                  data-jos_delay={cs.delay}
                >
                  <CaseStudyCard cs={cs} index={i} />
                </li>
              ))}

              {filtered.length === 0 && (
                <li className="liquid-glass rounded-[28px] p-8 text-center">
                  <div className="font-raleway text-2xl font-bold text-black">
                    No projects here... yet.
                  </div>
                  <p className="mt-2 font-dmSans text-[16px] leading-[1.7] text-black/70">
                    Try another category or{" "}
                    <Link href="/contact" className="underline">
                      tell us what you’re building
                    </Link>
                    .
                  </p>
                </li>
              )}
            </ul>

            {remaining > 0 && (
              <div className="jos mt-10" data-jos_animation="fade">
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="h-px flex-1 bg-black/10" />
                    <button
                      onClick={() => setVisibleCount((v) => v + 6)}
                      className={SHOW_MORE_BUTTON}
                    >
                      <span>Show {Math.min(6, remaining)} more</span>
                      <span className="relative -mr-1 grid h-5 w-5 place-content-center rounded-full bg-black text-white">
                        <svg
                          viewBox="0 0 20 20"
                          className="h-3 w-3"
                          aria-hidden="true"
                        >
                          <path
                            d="M6 7l4 4 4-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <div className="h-px flex-1 bg-black/10" />
                  </div>
                  <div className={`${LABEL} mt-3 text-center`}>
                    Showing {Math.min(visibleCount, filtered.length)} of {filtered.length}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer_01 />
    </>
  );
}
