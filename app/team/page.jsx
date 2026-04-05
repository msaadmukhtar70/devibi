export const revalidate = 86400;
export const dynamic = "error";

export const metadata = {
  title: "Work With Us | Devibi",
  description:
    "We're a senior-only, remote-first software development agency registered in Northern Ireland, UK. Interested in working together? Get in touch.",
  alternates: { canonical: "https://www.devibi.com/team" },
};

import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLD } from "@/lib/jsonld";

const H1 =
  "font-raleway text-[40px] leading-[1.06] sm:text-[48px] lg:text-[64px] xl:text-[80px]";
const H2 =
  "font-raleway text-[32px] leading-[1.06] sm:text-[40px] lg:text-[48px]";
const BODY = "font-dmSans text-[16px] leading-[1.7] text-black/80";

export default function Team() {
  const crumbs = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Work With Devibi", item: "/team" },
  ]);

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden">
        <Breadcrumb
          title="Work With Devibi"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Work With Devibi" },
          ]}
        />

        <section id="work-with-devibi-intro">
          <div className="pb-20 xl:pb-[130px]">
            <div className="global-container">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,_1.2fr)_0.8fr]">
                <div className="rounded-[20px] bg-colorLinenRuffle p-8 lg:p-10">
                  <p className={BODY}>
                    Devibi is a senior-only, remote-first team that helps UK founders and established firms scope, design, and ship software with less noise and more momentum.
                  </p>
                  <p className={`${BODY} mt-4`}>
                    We are registered in Northern Ireland, UK, and we keep our teams deliberately lean so clients work directly with experienced product designers, developers, and strategists from day one.
                  </p>
                </div>
                <div className="rounded-[20px] bg-black p-8 text-white lg:p-10">
                  <p className="font-dmSans text-[13px] uppercase tracking-[0.14em] text-white/70">
                    How we work
                  </p>
                  <p className="mt-4 font-raleway text-[28px] font-bold leading-tight">
                    Small team. Senior people. Clear ownership.
                  </p>
                  <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-white/80">
                    If that sounds like your kind of environment, we should talk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="what-we-look-for">
          <div className="pb-20 xl:pb-[130px]">
            <div className="global-container">
              <div className="mx-auto max-w-4xl">
                <h2 className={H2}>What We Look For</h2>
                <ul className="mt-8 space-y-4">
                  {[
                    "Senior product designers, developers, and strategists who can own outcomes without heavy supervision.",
                    "People who are comfortable in a remote-first, async-friendly environment and communicate clearly with clients.",
                    "Teammates who care about clean handoff, accessibility, and measurable business impact as much as visual polish or code quality.",
                    "Builders who are pragmatic, collaborative, and confident challenging scope when it protects the result.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-black/10"
                    >
                      <span className="mt-2 inline-block h-2 w-2 rounded-full bg-colorOrangyRed" />
                      <span className={BODY}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="open-roles">
          <div className="pb-40 xl:pb-[200px]">
            <div className="global-container">
              <div className="rounded-[20px] bg-colorLinenRuffle p-8 lg:p-10">
                <h2 className={H2}>Open Roles</h2>
                <p className={`${BODY} mt-6 max-w-3xl`}>
                  We&apos;re not actively hiring right now. But if you&apos;re a senior product designer, developer or strategist who aligns with how we work, we&apos;d love to hear from you.
                </p>
                <p className={`${BODY} mt-4`}>
                  Email us at{" "}
                  <a
                    href="mailto:hello@devibi.com"
                    className="font-semibold text-black underline decoration-colorOrangyRed underline-offset-4"
                  >
                    hello@devibi.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <JsonLd id="ld-breadcrumb-team" data={crumbs} />
      <Footer_01 />
    </>
  );
}
