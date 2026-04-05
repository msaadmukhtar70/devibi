import { BLOGS, getCategoryCounts } from "@/lib/blogs";
import { baseMeta, urlFor } from "@/lib/seo/meta";
import { breadcrumbLD, itemListLD } from "@/lib/jsonld";
import JsonLd from "@/components/seo/JsonLd";
import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import Image from "next/image";
import Link from "next/link";
import BlogsClient from "./BlogsClient";
import { Suspense } from "react";

export const dynamic = "force-static";
export const revalidate = 86400;

export function generateMetadata() {
  const canonical = urlFor("/blogs");
  return baseMeta({
    title: "Blog",
    description: "Insights on building and growing B2B SaaS.",
    canonical,
  });
}

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function toParam(str = "") {
  return encodeURIComponent(str);
}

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

export default function Page() {
  const canonical = urlFor("/blogs");
  const crumbs = breadcrumbLD([
    { name: "Home", item: urlFor("/") },
    { name: "Blog", item: canonical },
  ]);
  const list = itemListLD(
    (BLOGS || []).slice(0, 10).map((b) => ({
      url: urlFor(`/blogs/${b.slug}`),
      name: b.title,
    }))
  );

  const sorted = [...BLOGS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const categories = getCategoryCounts();
  const recent = sorted.slice(0, 3);
  const tagSet = new Set();
  BLOGS.forEach((b) => (b.tags || []).forEach((t) => tagSet.add(t)));
  const tags = Array.from(tagSet).slice(0, 12);

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden bg-colorLinenRuffle">
        <Breadcrumb
          title="The Devibi Playbook"
          titleClassName={H1}
          items={[
            { label: "Home", href: "/" },
            { label: "Blog" },
          ]}
        />

        <section className="relative overflow-hidden pb-20 pt-6 lg:pb-24">
          <div className="liquid-orb liquid-orb-orange right-[-60px] top-10 h-[260px] w-[260px] lg:h-[340px] lg:w-[340px]" />
          <div className="liquid-orb liquid-orb-orange left-[-40px] bottom-8 h-[180px] w-[180px] lg:h-[220px] lg:w-[220px]" />

          <div className="global-container px-4">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
              <div className="relative z-[1]">
                <p className={LABEL}>Blog</p>
                <h1 className={`${H1} mt-4 max-w-[12ch] text-black`}>
                  The Devibi Playbook
                </h1>
                <p className={`${LEAD} mt-6 max-w-3xl text-black/80`}>
                  Practical writing on building, launching, pricing, activation,
                  and AI adoption for SaaS founders and specialist firms.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className={PRIMARY_BUTTON}>
                    Start a Project
                  </Link>
                  <Link href="/solutions" className={SECONDARY_BUTTON}>
                    Explore Solutions
                  </Link>
                </div>

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    `✓ ${BLOGS.length} articles`,
                    `✓ ${categories.length} focus areas`,
                    `✓ Recent founder playbooks`,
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
                    Read by priority
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        What’s inside
                      </p>
                      <p className="mt-2 font-raleway text-[28px] font-bold leading-tight text-black">
                        Strategy, pricing, launch, and practical AI
                      </p>
                      <p className="mt-3 font-dmSans text-[15px] leading-[1.7] text-black/75">
                        Writing built to help teams make sharper product and delivery decisions.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-white/70 p-5 ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                          Best for
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-black">
                          Founders
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-black/70">
                          Clarity around product scope, growth, and delivery choices.
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-black p-5 text-white ring-1 ring-black/10">
                        <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-white/55">
                          Reading style
                        </p>
                        <p className="mt-3 font-raleway text-[28px] font-bold leading-tight text-colorOrangyRed">
                          Actionable
                        </p>
                        <p className="mt-3 font-dmSans text-[14px] leading-[1.7] text-white/72">
                          Less theory, more practical next steps.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 p-5 ring-1 ring-black/10">
                      <p className="font-dmSans text-[13px] uppercase tracking-[0.12em] text-black/55">
                        Latest topics
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {tags.slice(0, 6).map((tag) => (
                          <Link
                            key={tag}
                            href={`/blogs?tag=${toParam(tag.toLowerCase())}`}
                            className="rounded-full border border-black/10 bg-white/78 px-3 py-2 font-dmSans text-[12px] font-semibold uppercase tracking-[0.1em] text-black/72 transition-colors hover:border-colorOrangyRed hover:text-colorOrangyRed"
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-28 lg:pb-36">
          <div className="global-container px-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-10">
              <div className="flex flex-col gap-y-10 lg:gap-y-12">
                <div className="jos max-w-3xl" data-jos_animation="fade-up">
                  <p className={LABEL}>Latest articles</p>
                  <h2 className={`${H2} mt-3 text-black`}>
                    Recent writing from the playbook
                  </h2>
                  <p className={`${BODY} mt-4 max-w-2xl text-black/74`}>
                    Use search, categories, and tags to narrow the list, then jump into the articles most relevant to your stage.
                  </p>
                </div>

                <Suspense fallback={<div>Loading playbooks...</div>}>
                  <BlogsClient allBlogs={BLOGS} />
                </Suspense>
              </div>

              <aside className="jos flex flex-col gap-y-5" data-jos_animation="fade-up">
                <div className="liquid-glass rounded-[28px] p-5 lg:p-6">
                  <form action="/blogs" method="get" className="relative">
                    <label htmlFor="blog-search" className="sr-only">
                      Search the playbook
                    </label>
                    <input
                      id="blog-search"
                      type="search"
                      name="q"
                      placeholder="Search the playbook..."
                      className="h-[58px] w-full rounded-[18px] border border-black/10 bg-white/85 py-[15px] pl-14 pr-5 font-dmSans text-[16px] outline-none transition-all placeholder:text-black/38 focus:border-colorOrangyRed"
                    />
                    <button type="submit" className="absolute left-5 top-0 flex h-full items-center">
                      <Image
                        src="/assets/img_placeholder/th-1/icon-black-search.svg"
                        alt="search"
                        width={18}
                        height={18}
                      />
                    </button>
                  </form>
                </div>

                <div className="liquid-glass rounded-[28px] p-6">
                  <p className={LABEL}>Categories</p>
                  <ul className="mt-5 space-y-3">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/blogs?category=${c.slug}`}
                          className="flex items-center justify-between rounded-[18px] bg-white/74 px-4 py-3 ring-1 ring-black/8 transition-colors hover:text-colorOrangyRed"
                        >
                          <span className="font-dmSans text-[15px] font-medium text-black">
                            {c.name}
                          </span>
                          <span className="font-dmSans text-[13px] text-black/45">
                            {c.count}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="liquid-glass rounded-[28px] p-6">
                  <p className={LABEL}>Recent plays</p>
                  <ul className="mt-5 flex flex-col gap-y-4">
                    {recent.map((r) => (
                      <li
                        key={r.slug}
                        className="group rounded-[20px] bg-white/76 p-4 ring-1 ring-black/8"
                      >
                        <Link
                          href={`/blogs/${r.slug}`}
                          className="flex flex-col gap-4 sm:flex-row"
                        >
                          <div className="overflow-hidden rounded-[16px] sm:w-[120px] sm:min-w-[120px]">
                            <Image
                              src={r.hero?.src || "/assets/img_placeholder/th-1/blog-recent-img-1.jpg"}
                              alt={r.hero?.alt || r.title}
                              width={120}
                              height={96}
                              className="h-[180px] w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-[96px]"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.12em] text-black/45">
                              {formatDate(r.date)}
                            </p>
                            <p className="mt-2 font-raleway text-[18px] font-bold leading-[1.2] text-black transition-colors group-hover:text-colorOrangyRed">
                              {r.title}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="liquid-glass rounded-[28px] p-6">
                  <p className={LABEL}>Tags</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Link
                        key={t}
                        href={`/blogs?tag=${toParam(t.toLowerCase())}`}
                        className="rounded-full border border-black/10 bg-white/78 px-3 py-2 font-dmSans text-[12px] font-semibold uppercase tracking-[0.1em] text-black/72 transition-colors hover:border-colorOrangyRed hover:text-colorOrangyRed"
                      >
                        {t}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="liquid-glass rounded-[28px] p-6">
                  <p className={LABEL}>Get the playbook</p>
                  <h2 className="mt-3 font-raleway text-[28px] font-bold leading-[1.1] text-black">
                    Follow the best posts as they land
                  </h2>
                  <p className="mt-4 font-dmSans text-[15px] leading-[1.7] text-black/72">
                    Get practical writing for B2B SaaS founders and specialist firms. No fluff, just useful strategy.
                  </p>
                  <form action="#" method="post" className="mt-5 flex flex-col gap-4">
                    <input
                      type="email"
                      name="sidebar-newsletter"
                      id="sidebar-newsletter"
                      placeholder="Enter your email address"
                      className="h-[58px] w-full rounded-[18px] border border-black/10 bg-white/85 px-5 py-[15px] font-dmSans text-[16px] outline-none transition-all placeholder:text-black/38 focus:border-colorOrangyRed"
                      required
                    />
                    <button
                      type="submit"
                      className={PRIMARY_BUTTON}
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <JsonLd id="ld-breadcrumb" data={crumbs} />
        <JsonLd id="ld-itemlist" data={list} />
      </main>
      <Footer_01 />
    </>
  );
}
