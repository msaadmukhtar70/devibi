"use client";

import Link from "next/link";
import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import Breadcrumb from "@/components/Breadcrumb";
import PricingAccordion from "@/components/PricingAccordion";
import useTabs from "@/components/hooks/useTabs";

const H1 =
  "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const PRIMARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";
const SECONDARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-transparent px-8 py-4 font-dmSans text-[16px] text-black after:bg-black hover:text-white";

const pricingSignals = [
  "✓ 48-hour scope response",
  "✓ Weekly working demos",
  "✓ Clear price bands upfront",
];

const fixedScopePlans = [
  {
    name: "Launch Blueprint",
    label: "For idea validation",
    price: "From $10k",
    cadence: "Fixed price",
    description:
      "A one week sprint that defines scope, highlights risks, and delivers a clickable prototype with a clear MVP plan.",
    features: [
      "Clickable wireflows and demo script",
      "Prioritized backlog with acceptance criteria",
      "Risk and dependency register",
      "MVP scope, timeline, and price range",
    ],
    href: "/services/launch-blueprint",
    cta: "Learn more",
  },
  {
    name: "MVP Sprint",
    label: "For market launch",
    price: "From $50k",
    cadence: "Fixed price",
    description:
      "An 8 to 12 week build that ships a production ready V1, tested with real users and instrumented from day one.",
    features: [
      "Product design and UI kit",
      "Working software with CI and docs",
      "Weekly demos and story sign-off",
      "QA, telemetry, and rollout plan",
    ],
    href: "/services/mvp-sprint",
    cta: "Learn more",
    featured: true,
  },
];

const retainerPlans = [
  {
    name: "Activation Lift",
    label: "For growth and onboarding",
    price: "From $15k",
    cadence: "Per month",
    description:
      "Ongoing experiments to improve activation, time to value, and retention while reducing support load.",
    features: [
      "Onboarding and funnel audit",
      "A/B tests on pricing and paywalls",
      "Event tracking and dashboards",
      "Monthly growth report and roadmap",
    ],
    href: "/services/activation-lift",
    cta: "Learn more",
  },
  {
    name: "Dedicated Team",
    label: "For scaling products",
    price: "Custom quote",
    cadence: "Monthly",
    description:
      "A senior product squad that works as your in-house team with clean interfaces, CI, and clear ownership.",
    features: [
      "2 to 4 senior engineers",
      "Product and design lead",
      "Rolling roadmap and weekly demos",
      "Full integration with your tools",
    ],
    href: "/contact",
    cta: "Get a quote",
    featured: true,
  },
];

function PricingCard({ plan, index }) {
  return (
    <li className="jos" data-jos_animation="fade-up" data-jos_delay={`${index * 0.1}`}>
      <article
        className={`liquid-glass h-full rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8 ${
          plan.featured ? "ring-1 ring-colorOrangyRed/30" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
              0{index + 1}
            </span>
            <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/42">
              {plan.label}
            </span>
          </div>
          {plan.featured ? (
            <span className="rounded-full bg-colorOrangyRed px-3 py-1 font-dmSans text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Recommended
            </span>
          ) : null}
        </div>

        <h3 className="mt-6 font-raleway text-[32px] font-bold leading-[1.05] text-black">
          {plan.name}
        </h3>

        <div className="mt-6 rounded-[22px] bg-white/78 p-5 ring-1 ring-black/10">
          <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
            {plan.cadence}
          </p>
          <p className="mt-2 font-raleway text-[34px] font-bold leading-tight text-black">
            {plan.price}
          </p>
          <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
            {plan.description}
          </p>
        </div>

        <ul className="mt-6 space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-colorOrangyRed/12 font-dmSans text-[11px] font-semibold text-colorOrangyRed">
                ✓
              </span>
              <span className="font-dmSans text-[16px] leading-[1.7] text-black/78">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href={plan.href}
            className={plan.featured ? PRIMARY_BUTTON : SECONDARY_BUTTON}
          >
            {plan.cta}
          </Link>
        </div>
      </article>
    </li>
  );
}

function PricingClient() {
  const [activeTab, handleTab] = useTabs(0);
  const activePlans = activeTab === 0 ? fixedScopePlans : retainerPlans;

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle">
        <Breadcrumb
          title="Pricing & Engagement Models"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Pricing" },
          ]}
        />

        <section className="relative overflow-hidden pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-12 h-[260px] w-[260px] lg:h-[340px] lg:w-[340px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-8 h-[180px] w-[180px] lg:h-[230px] lg:w-[230px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70">
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  Founder-friendly pricing
                </div>
                <h1 className={`${H1} mt-6 max-w-[12ch] text-black`}>
                  Clear pricing for defined outcomes
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  Two ways to work with us, both built for focused delivery.
                  Choose a fixed-scope sprint when the outcome is clear, or a
                  monthly retainer for ongoing product momentum. Transparent
                  scope, weekly demos, and zero surprises.
                </p>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {pricingSignals.map((item) => (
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
                    What you always get
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Response window
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        48-hour scope
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        A short plan with features, risks, timeline and a price band.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Delivery style
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          Fixed outcomes
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Clear deliverables and acceptance criteria from the start.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Visibility
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Weekly demos
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Working software shown every single week.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Built for clarity
                      </p>
                      <p className="mt-2 font-raleway text-[24px] font-bold leading-tight text-black">
                        Scope, demos and decisions that stay moving.
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Clear deliverables up front, weekly working reviews, and no dead time between questions and progress.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-20 lg:pb-28">
          <div className="global-container px-4">
            <div className="jos flex justify-center" data-jos_delay="0.2">
              <div className="liquid-glass inline-flex flex-wrap items-center gap-2 rounded-[50px] px-2 py-2">
                <button
                  className={`rounded-[999px] px-5 py-3 font-dmSans text-[14px] font-semibold uppercase tracking-[0.1em] transition-all ${
                    activeTab === 0
                      ? "bg-black text-white"
                      : "text-black/62 hover:bg-white/70"
                  }`}
                  onClick={() => handleTab(0)}
                  data-tab="fixed-scope"
                >
                  Fixed-Scope Sprints
                </button>
                <button
                  className={`rounded-[999px] px-5 py-3 font-dmSans text-[14px] font-semibold uppercase tracking-[0.1em] transition-all ${
                    activeTab === 1
                      ? "bg-black text-white"
                      : "text-black/62 hover:bg-white/70"
                  }`}
                  onClick={() => handleTab(1)}
                  data-tab="retainer"
                >
                  Monthly Retainers
                </button>
              </div>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:mt-16">
              {activePlans.map((plan, index) => (
                <PricingCard key={plan.name} plan={plan} index={index} />
              ))}
            </ul>
          </div>
        </section>

        <section className="relative pb-28 lg:pb-36">
          <div className="liquid-orb liquid-orb-orange left-[-40px] top-10 h-[180px] w-[180px]" />
          <div className="global-container px-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div className="liquid-glass rounded-[30px] p-6 lg:sticky lg:top-28 lg:p-8">
                <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                  Pricing FAQ
                </p>
                <h2 className={`${H2} mt-4 text-black`}>
                  Questions about pricing and process
                </h2>
                <p className={`${LEAD} mt-5 text-black/78`}>
                  We keep pricing simple. You get clear scope, weekly demos, and
                  acceptance criteria for every story. If you do not see your
                  question here, reach out and we will answer in detail.
                </p>
                <div className="mt-8">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Ask a question
                  </Link>
                </div>
              </div>

              <div className="liquid-glass rounded-[30px] p-6 lg:p-8">
                <PricingAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer_01 />
    </>
  );
}

export default PricingClient;
