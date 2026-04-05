import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLD, webPageLD } from "@/lib/jsonld";
import { baseMeta, urlFor } from "@/lib/seo/meta";

export const revalidate = 86400;
export const dynamic = "error";

export function generateMetadata() {
  const canonical = urlFor("/privacy");
  return baseMeta({
    title: "Privacy Policy",
    description:
      "Read how Devibi collects, uses, and protects information shared through this website and during project enquiries.",
    canonical,
  });
}

const sections = [
  {
    title: "What We Collect",
    body:
      "When you contact Devibi, we may collect your name, company details, email address, phone number, and any project information you choose to share.",
  },
  {
    title: "How We Use Information",
    body:
      "We use the information you provide to respond to enquiries, scope projects, improve our website, and manage client relationships. We do not sell personal information.",
  },
  {
    title: "Data Storage and Security",
    body:
      "We keep enquiry and project data only for as long as necessary for legitimate business and legal purposes. We use reasonable technical and organisational measures to protect that information.",
  },
  {
    title: "Your Rights",
    body:
      "You can request access to, correction of, or deletion of personal information we hold about you. For any privacy request, contact hello@devibi.com.",
  },
];

export default function PrivacyPage() {
  const canonical = "/privacy";
  const web = webPageLD({
    canonical,
    title: "Privacy Policy | Devibi",
    description:
      "Read how Devibi collects, uses, and protects information shared through this website and during project enquiries.",
  });
  const crumbs = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Privacy Policy", item: canonical },
  ]);

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden">
        <Breadcrumb
          title="Privacy Policy"
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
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
                For privacy-related questions, email hello@devibi.com. This page is
                a general website privacy notice and should be reviewed alongside any
                project-specific agreements where applicable.
              </p>
            </div>
          </div>
        </section>

        <JsonLd id="ld-privacy" data={web} />
        <JsonLd id="ld-breadcrumb-privacy" data={crumbs} />
      </main>
      <Footer_01 />
    </>
  );
}
