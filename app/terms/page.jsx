import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLD, webPageLD } from "@/lib/jsonld";
import { baseMeta, urlFor } from "@/lib/seo/meta";

export const revalidate = 86400;
export const dynamic = "error";

export function generateMetadata() {
  const canonical = urlFor("/terms");
  return baseMeta({
    title: "Terms of Service",
    description:
      "Review the general terms that apply when using the Devibi website and engaging Devibi for software services.",
    canonical,
  });
}

const sections = [
  {
    title: "Use of This Website",
    body:
      "You may use this website for lawful purposes only. You must not misuse the site, attempt to interfere with its operation, or use any content in a misleading way.",
  },
  {
    title: "Project Engagements",
    body:
      "Any software, strategy, design, or delivery work provided by Devibi is governed by a separate proposal, statement of work, or client agreement. Those documents take precedence over this general page.",
  },
  {
    title: "Intellectual Property",
    body:
      "Unless otherwise agreed in writing, all website content, branding, and materials created by Devibi remain the property of Devibi. Client project IP is handled in the relevant engagement documents.",
  },
  {
    title: "Liability",
    body:
      "This website is provided on an as-is basis. While we aim to keep information accurate and up to date, Devibi does not guarantee that all content is complete, error-free, or continuously available.",
  },
];

export default function TermsPage() {
  const canonical = "/terms";
  const web = webPageLD({
    canonical,
    title: "Terms of Service | Devibi",
    description:
      "Review the general terms that apply when using the Devibi website and engaging Devibi for software services.",
  });
  const crumbs = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Terms of Service", item: canonical },
  ]);

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden">
        <Breadcrumb
          title="Terms of Service"
          items={[
            { label: "Home", href: "/" },
            { label: "Terms of Service" },
          ]}
        />

        <section className="pb-20 xl:pb-[150px]">
          <div className="global-container">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[20px] bg-colorLinenRuffle p-6 ring-1 ring-black/10 lg:p-8"
                >
                  <h2 className="font-raleway text-[28px] font-bold leading-tight text-black">
                    {section.title}
                  </h2>
                  <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-[20px] bg-white p-6 ring-1 ring-black/10 lg:p-8">
              <h2 className="font-raleway text-[28px] font-bold leading-tight text-black">
                Contact
              </h2>
              <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray">
                If you have questions about these terms or need a copy of a project-
                specific agreement, contact hello@devibi.com.
              </p>
            </div>
          </div>
        </section>

        <JsonLd id="ld-terms" data={web} />
        <JsonLd id="ld-breadcrumb-terms" data={crumbs} />
      </main>
      <Footer_01 />
    </>
  );
}
