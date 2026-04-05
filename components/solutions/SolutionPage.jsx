import Image from "next/image";
import Link from "next/link";
import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import PageBreadcrumb from "@/components/solutions/PageBreadcrumb";
import {
  getSolutionBreadcrumbItems,
  getSolutionBreadcrumbJsonLd,
  getSolutionServiceJsonLd,
} from "@/lib/solutions";

const H1 =
  "font-raleway text-[48px] font-bold leading-tight sm:text-[56px] lg:text-[64px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const H3 =
  "font-raleway text-[22px] font-bold leading-tight sm:text-[24px] lg:text-[28px]";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const BODY = "font-dmSans text-[16px] leading-[1.7] text-colorCodGray";
const PRIMARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white";
const SECONDARY_BUTTON =
  "button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-transparent px-8 py-4 font-dmSans text-[16px] text-black after:bg-black hover:text-white";

function PainCard({ item, index }) {
  return (
    <li className="jos" data-jos_animation="fade-up" data-jos_delay={`${index * 0.1}`}>
      <article className="liquid-glass h-full rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
        <h3 className={H3}>{item.title}</h3>
        <p className={`${BODY} mt-4`}>{item.body}</p>
      </article>
    </li>
  );
}

function BuildCard({ item, index }) {
  return (
    <li className="jos" data-jos_animation="fade-up" data-jos_delay={`${index * 0.1}`}>
      <article className="liquid-glass-dark h-full rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8">
        <h3 className={`${H3} text-white`}>{item.title}</h3>
        <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-white/75">{item.description}</p>
      </article>
    </li>
  );
}

function ServiceCard({ item, index }) {
  return (
    <li className="jos" data-jos_animation="fade-up" data-jos_delay={`${index * 0.1}`}>
      <Link
        href={item.href}
        aria-label={item.title}
        className="liquid-glass flex h-full items-center justify-between rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-md lg:p-8"
      >
        <h3 className={H3}>{item.title}</h3>
        <span
          aria-hidden="true"
          className="ml-4 font-dmSans text-[18px] font-medium text-colorOrangyRed"
        >
          →
        </span>
      </Link>
    </li>
  );
}

function ProofCard({ item, index }) {
  return (
    <li className="jos" data-jos_animation="fade-up" data-jos_delay={`${index * 0.1}`}>
      <Link
        href={item.href}
        className="liquid-glass-dark block h-full overflow-hidden rounded-[24px] transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
      >
        <Image
          src={item.image}
          alt={item.alt}
          width={720}
          height={480}
          className="h-56 w-full object-cover"
        />
        <div className="p-6 lg:p-8">
          <h3 className={`${H3} text-white`}>{item.title}</h3>
        </div>
      </Link>
    </li>
  );
}

export default function SolutionPage({ solution }) {
  const breadcrumbJsonLd = getSolutionBreadcrumbJsonLd(solution);
  const serviceJsonLd = getSolutionServiceJsonLd(solution);

  return (
    <>
      <JsonLd id={`ld-breadcrumb-${solution.slug}`} data={breadcrumbJsonLd} />
      <JsonLd id={`ld-solution-${solution.slug}`} data={serviceJsonLd} />

      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle font-dmSans">
        <section className="relative overflow-hidden bg-colorLinenRuffle pb-20 pt-10 lg:pb-24 lg:pt-14">
          <div className="liquid-orb liquid-orb-orange right-[-70px] top-16 h-[280px] w-[280px]" />
          <div className="liquid-orb liquid-orb-orange left-0 bottom-6 h-[220px] w-[220px]" />
          <div className="global-container px-4">
            <PageBreadcrumb items={getSolutionBreadcrumbItems(solution)} />
            <div className="liquid-glass rounded-[32px] p-6 lg:p-8 xl:p-12">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 font-dmSans text-[13px] font-semibold uppercase tracking-[0.12em] text-black/70">
                    <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                    {solution.heroEyebrow || solution.navTitle}
                  </p>
                  <h1 className={`${H1} mt-4 max-w-[14ch] text-black`}>{solution.heroTitle}</h1>
                  <p className="mt-6 max-w-2xl font-dmSans text-[18px] leading-[1.7] text-black/78">
                    {solution.heroBody}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href={solution.heroPrimaryCta.href} className={PRIMARY_BUTTON}>
                      {solution.heroPrimaryCta.label}
                    </Link>
                    <Link href={solution.heroSecondaryCta.href} className={SECONDARY_BUTTON}>
                      {solution.heroSecondaryCta.label}
                    </Link>
                  </div>
                </div>

                <div className="liquid-glass rounded-[24px] p-4">
                  <Image
                    src={solution.heroImage.src}
                    alt={solution.heroImage.alt}
                    width={1200}
                    height={900}
                    priority
                    className="h-full w-full rounded-[18px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20 lg:py-32" aria-labelledby="solution-pains-heading">
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="solution-pains-heading" className={H2}>
                {solution.painHeading}
              </h2>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {solution.pains.map((pain, index) => (
                <PainCard key={pain.title} item={pain} index={index} />
              ))}
            </ul>
          </div>
        </section>

        {solution.buildCards?.length ? (
          <section className="bg-black py-20 text-white lg:py-32" aria-labelledby="solution-build-heading">
            <div className="global-container px-4">
              <div className="mx-auto max-w-3xl text-center">
                <h2 id="solution-build-heading" className={`${H2} text-white`}>
                  {solution.buildHeading}
                </h2>
              </div>
              <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {solution.buildCards.map((item, index) => (
                  <BuildCard key={item.title} item={item} index={index} />
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="relative py-20 lg:py-32" aria-labelledby="solution-services-heading">
          <div className="global-container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="solution-services-heading" className={H2}>
                {solution.servicesHeading}
              </h2>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {solution.services.map((service, index) => (
                <ServiceCard key={service.href} item={service} index={index} />
              ))}
            </ul>
          </div>
        </section>

        {solution.proofItems?.length ? (
          <section className="liquid-grid relative overflow-hidden bg-black py-20 text-white lg:py-32" aria-labelledby="solution-proof-heading">
            <div className="global-container px-4">
              <div className="mx-auto max-w-3xl text-center">
                <h2 id="solution-proof-heading" className={`${H2} text-white`}>
                  {solution.proofHeading}
                </h2>
              </div>
              <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {solution.proofItems.map((item, index) => (
                  <ProofCard key={item.href} item={item} index={index} />
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {solution.insight ? (
          <section className="py-20 lg:py-32" aria-labelledby="solution-insight-heading">
            <div className="global-container px-4">
              <div className="liquid-glass mx-auto max-w-4xl rounded-[28px] p-8 lg:p-10">
                <h2 id="solution-insight-heading" className={H2}>
                  {solution.insight.heading}
                </h2>
                <div className={`${LEAD} mt-6 space-y-5`}>
                  {solution.insight.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <Link
                  href={solution.insight.link.href}
                  className="mt-8 inline-flex items-center gap-2 font-dmSans text-[15px] font-medium text-black transition-colors hover:text-colorOrangyRed"
                >
                  {solution.insight.link.label}
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-black py-20 text-white lg:py-32" aria-labelledby="solution-cta-heading">
          <div className="global-container px-4">
            <div className="liquid-glass-dark mx-auto max-w-3xl rounded-[30px] p-8 text-center lg:p-12">
              <h2 id="solution-cta-heading" className={`${H2} text-white`}>
                {solution.cta.heading}
              </h2>
              <p className="mt-6 font-dmSans text-[18px] leading-[1.7] text-white/80">
                {solution.cta.body}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href={solution.cta.primary.href}
                  className="button inline-flex items-center justify-center rounded-[50px] border-2 border-white bg-white px-8 py-4 font-dmSans text-[16px] text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white"
                >
                  {solution.cta.primary.label}
                </Link>
                <Link
                  href={solution.cta.secondary.href}
                  className="button inline-flex items-center justify-center rounded-[50px] border-2 border-white bg-transparent px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white"
                >
                  {solution.cta.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer_01 />
    </>
  );
}
