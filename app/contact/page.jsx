'use client';

import { useState } from 'react';
import Link from 'next/link';
import Footer_01 from "@/components/footer/Footer";
import Header_01 from "@/components/header/Header_01";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumb from "@/components/Breadcrumb";
import { webPageLD, breadcrumbLD } from "@/lib/jsonld";

const H1 =
  "font-raleway text-[40px] font-bold leading-tight sm:text-[48px] lg:text-[56px] xl:text-[64px]";
const H2 =
  "font-raleway text-[32px] font-bold leading-tight sm:text-[40px] lg:text-[48px]";
const LEAD = "font-dmSans text-[18px] leading-[1.7] text-colorCodGray";
const LABEL =
  "font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-black/48";
const INPUT =
  "w-full rounded-[18px] border border-black/10 bg-white/85 px-5 py-4 font-dmSans text-[16px] font-medium text-black outline-none transition-all placeholder:text-black/38 focus:border-colorOrangyRed focus:bg-white";

const contactSignals = [
  "✓ Reply within 24–48 hours",
  "✓ Fixed-price planning",
  "✓ Discovery-first process",
];

const contactCards = [
  {
    label: "Email",
    value: "hello@devibi.com",
    href: "mailto:hello@devibi.com",
    body: "Send your scope, docs, links or even a rough idea.",
  },
  {
    label: "Phone",
    value: "+44 751 3671716",
    href: "tel:+447513671716",
    body: "Best for urgent questions or a quick intro conversation.",
  },
  {
    label: "Based in",
    value: "Northern Ireland, UK",
    body: "Remote-first, working with clients across the United Kingdom.",
  },
];

const nextSteps = [
  "You send your goals, constraints and any existing material.",
  "We review the scope and reply with a plan, timeline and price band.",
  "If it fits, we book a short discovery call and move quickly from there.",
];

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const formData = new FormData(e.target);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        e.target.reset();
      } else {
        setSubmitError('Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const web = webPageLD({
    canonical: "/contact",
    title: "Contact | Devibi",
    description: "Get in touch with Devibi for web and mobile app development in the UK.",
    type: "ContactPage",
  });

  const crumbs = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Contact", item: "/contact" },
  ]);

  const orgContact = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Devibi",
    url: "https://www.devibi.com",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@devibi.com",
        telephone: "+44 751 3671716",
        availableLanguage: ["en"],
      },
    ],
  };

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle font-dmSans">
        <Breadcrumb
          title="Contact"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />

        <section className="relative overflow-hidden bg-colorLinenRuffle pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-70px] top-12 h-[280px] w-[280px]" />
          <div className="liquid-orb liquid-orb-orange left-[-30px] bottom-8 h-[220px] w-[220px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/70">
                  <span className="h-2 w-2 rounded-full bg-colorOrangyRed" />
                  Start a project conversation
                </div>
                <h1 className={`${H1} mt-6 max-w-[10ch] text-black`}>
                  Let&apos;s Scope Your Next Release
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  Send your goals, constraints and any existing assets. We&apos;ll reply
                  within 24–48 hours with a scoped plan, timeline and price band. If
                  it&apos;s a fit, we start with a short, focused discovery call.
                </p>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {contactSignals.map((item) => (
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
                    What happens next
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Response window
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        24–48 hours
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        A real reply with next steps, not an automated handoff.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          First output
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          Scope + timeline
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Enough clarity to decide quickly.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Best fit
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Focused builds
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Clear goals, defined constraints and momentum to ship.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <ol className="space-y-3">
                        {nextSteps.map((step, index) => (
                          <li key={step} className="flex items-start gap-3">
                            <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-colorOrangyRed/12 px-2 font-dmSans text-[11px] font-semibold uppercase tracking-[0.12em] text-colorOrangyRed">
                              0{index + 1}
                            </span>
                            <span className="font-dmSans text-[15px] leading-[1.7] text-black/75">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-20 lg:pb-28">
          <div className="global-container px-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] xl:gap-10">
              <div className="space-y-6">
                <div className="liquid-glass rounded-[30px] p-6 lg:p-8">
                  <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                    Direct contact
                  </p>
                  <h2 className={`${H2} mt-4 text-black`}>
                    Tell us what you&apos;re building
                  </h2>
                  <p className={`${LEAD} mt-5 text-black/78`}>
                    If email is easier, you can contact us directly. If you want a scoped
                    reply, use the form and include as much context as you have.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {contactCards.map((item, index) => {
                    const content = (
                      <article className="liquid-glass h-full rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                            0{index + 1}
                          </p>
                          <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(25,25,25,0.04),rgba(254,51,10,0.22),rgba(25,25,25,0.04))]" />
                        </div>
                        <p className="mt-5 font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-black/45">
                          {item.label}
                        </p>
                        <p className="mt-2 font-raleway text-[28px] font-bold leading-[1.15] text-black">
                          {item.value}
                        </p>
                        <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-black/72">
                          {item.body}
                        </p>
                      </article>
                    );

                    if (item.href) {
                      return (
                        <Link key={item.label} href={item.href}>
                          {content}
                        </Link>
                      );
                    }

                    return <div key={item.label}>{content}</div>;
                  })}
                </div>
              </div>

              <div className="liquid-glass rounded-[32px] p-5 lg:p-6">
                <div className="rounded-[26px] bg-white/78 p-6 ring-1 ring-black/10 lg:p-8">
                  <div className="flex flex-col gap-3 border-b border-black/8 pb-6">
                    <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.14em] text-colorOrangyRed">
                      Scope request
                    </p>
                    <h2 className="font-raleway text-[32px] font-bold leading-[1.1] text-black">
                      Contact form
                    </h2>
                    <p className="font-dmSans text-[16px] leading-[1.7] text-black/72">
                      Share your goals, timeline, constraints and any links that help us understand the project.
                    </p>
                  </div>

                  {isSubmitted && (
                    <div className="mt-6 rounded-[20px] border border-green-200 bg-green-50 px-5 py-4">
                      <h3 className="font-dmSans text-[15px] font-semibold text-green-800">
                        Message sent successfully
                      </h3>
                      <p className="mt-1 font-dmSans text-[14px] leading-[1.7] text-green-700">
                        We&apos;ll get back to you within 24–48 hours with a scoped plan and timeline.
                      </p>
                    </div>
                  )}

                  {submitError && (
                    <div className="mt-6 rounded-[20px] border border-red-200 bg-red-50 px-5 py-4">
                      <h3 className="font-dmSans text-[15px] font-semibold text-red-800">
                        Error sending message
                      </h3>
                      <p className="mt-1 font-dmSans text-[14px] leading-[1.7] text-red-700">
                        {submitError}
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-y-5">
                    <input
                      type="text"
                      name="website"
                      tabIndex="-1"
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                      <div className="flex flex-col gap-y-3">
                        <label htmlFor="contact-name" className={LABEL}>
                          Your name
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="contact-name"
                          placeholder="Jane Doe"
                          className={INPUT}
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-y-3">
                        <label htmlFor="contact-email" className={LABEL}>
                          Your email
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="contact-email"
                          placeholder="jane.doe@company.com"
                          className={INPUT}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                      <div className="flex flex-col gap-y-3">
                        <label htmlFor="contact-phone" className={LABEL}>
                          Phone (optional)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          id="contact-phone"
                          placeholder="+44 7..."
                          className={INPUT}
                        />
                      </div>

                      <div className="flex flex-col gap-y-3">
                        <label htmlFor="contact-company" className={LABEL}>
                          Company (optional)
                        </label>
                        <input
                          type="text"
                          name="company"
                          id="contact-company"
                          placeholder="Acme Ltd."
                          className={INPUT}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-y-3">
                      <label htmlFor="contact-message" className={LABEL}>
                        What are you building?
                      </label>
                      <textarea
                        name="message"
                        id="contact-message"
                        className={`${INPUT} min-h-[190px] resize-y`}
                        placeholder="Include your goals, timeline, constraints, and links to any existing products or documentation."
                        required
                        defaultValue=""
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="button inline-flex items-center justify-center rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[16px] text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Scope Request'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <JsonLd id="ld-contactpage" data={web} />
        <JsonLd id="ld-breadcrumb-contact" data={crumbs} />
        <JsonLd id="ld-org-contact" data={orgContact} />
      </main>
      <Footer_01 />
    </>
  );
}

export default Contact;
