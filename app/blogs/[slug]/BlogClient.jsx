'use client';

import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import Image from "next/image";
import Link from "next/link";

export default function BlogClient({ post }) {
  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  const richTextClassName =
    "font-dmSans text-[16px] leading-[1.8] text-black/80 [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-3 [&_a]:font-semibold [&_a]:text-colorOrangyRed [&_a]:transition-colors [&_a:hover]:text-black [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-colorOrangyRed [&_blockquote]:bg-colorLinenRuffle [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:italic [&_thead_th]:border-b [&_thead_th]:border-black/10 [&_thead_th]:bg-colorLinenRuffle [&_thead_th]:px-4 [&_thead_th]:py-3 [&_thead_th]:text-left [&_thead_th]:font-dmSans [&_thead_th]:text-[13px] [&_thead_th]:font-semibold [&_thead_th]:uppercase [&_thead_th]:tracking-[0.08em] [&_tbody_td]:border-b [&_tbody_td]:border-black/10 [&_tbody_td]:px-4 [&_tbody_td]:py-4 [&_tbody_td]:align-top";

  // Recent posts (exclude current)
  const recent = (post.allBlogs || []).filter((b) => b.slug !== post.slug).slice(0, 3);

  // Categories with counts
  const catCounts = (post.allBlogs || []).reduce((acc, b) => {
    if (!acc[b.category]) {
      acc[b.category] = {
        slug: b.category,
        name: b.categoryLabel || b.category,
        count: 0,
      };
    }
    acc[b.category].count += 1;
    return acc;
  }, {});
  const categories = Object.values(catCounts).sort((a, b) => a.name.localeCompare(b.name));

  // Prev/Next by array order
  const idx = (post.blogs || []).findIndex((b) => b.slug === post.slug);
  const prev = (post.blogs || [])[idx - 1];
  const next = (post.blogs || [])[idx + 1];
  const relatedPosts = (post.relatedReading || [])
    .map((slug) => (post.allBlogs || []).find((blog) => blog.slug === slug))
    .filter(Boolean);
  const authorName = typeof post.author === "string" ? post.author : post.author?.name;
  const authorUrl = typeof post.author === "string" ? "/about" : post.author?.url || "/about";

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden">
        <Breadcrumb
          title={post.title}
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blogs" },
            { label: post.title },
          ]}
        />

        {/* Blog Section */}
        <div className="blog-section">
          <div className="pb-40 xl:pb-[220px]">
            <div className="global-container">
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-[1fr,minmax(416px,_0.5fr)]">
                {/* Main */}
                <div className="flex flex-col gap-y-10 lg:gap-y-14 xl:gap-y-20">
                  {/* Article */}
                  <div className="flex flex-col gap-6">
                    <article className="jos overflow-hidden bg-white">
                      {/* Hero */}
                      {post.hero?.src && (
                        <div className="mb-7 block overflow-hidden rounded-[10px]">
                          <Image
                            src={post.hero.src}
                            alt={post.hero.alt || post.title}
                            width={856}
                            height={540}
                            className="h-auto w-full scale-100 object-cover"
                            priority
                          />
                        </div>
                      )}

                      {/* Meta */}
                      <ul className="flex flex-wrap items-center gap-6">
                        <li className="relative font-semibold after:absolute after:left-full after:top-1/2 after:h-[7px] after:w-[7px] after:-translate-y-1/2 after:translate-x-2 after:rounded-full after:bg-colorCodGray last:after:hidden">
                          <Link href={`/blogs/category/${post.category}`} className="hover:text-colorOrangyRed">
                            {post.categoryLabel || post.category}
                          </Link>
                        </li>
                        <li className="relative font-semibold after:absolute after:left-full after:top-1/2 after:h-[7px] after:w-[7px] after:-translate-y-1/2 after:translate-x-2 after:rounded-full after:bg-colorCodGray last:after:hidden">
                          <span className="hover:text-colorOrangyRed">{formatDate(post.date)}</span>
                        </li>
                        {authorName && (
                          <li className="relative font-semibold after:absolute after:left-full after:top-1/2 after:h-[7px] after:w-[7px] after:-translate-y-1/2 after:translate-x-2 after:rounded-full after:bg-colorCodGray last:after:hidden">
                            <Link href={authorUrl} className="hover:text-colorOrangyRed">
                              By {authorName}
                            </Link>
                          </li>
                        )}
                      </ul>

                      {post.introHtml ? (
                        <div
                          className={`mb-7 mt-5 text-[18px] leading-[1.7] ${richTextClassName}`}
                          dangerouslySetInnerHTML={{ __html: post.introHtml }}
                        />
                      ) : post.excerpt ? (
                        <p className="mb-7 mt-5 font-dmSans text-[18px] leading-[1.7] last:mb-0">
                          {post.excerpt}
                        </p>
                      ) : null}

                      {Array.isArray(post.sections) && post.sections.length > 0 ? (
                        <div className="mb-7 flex flex-col gap-8 last:mb-0">
                          {post.sections.map((section) => (
                            <section key={section.title}>
                              <h2 className="font-raleway text-[32px] font-bold leading-tight text-black">
                                {section.title}
                              </h2>
                              <div
                                className={`mt-5 ${richTextClassName}`}
                                dangerouslySetInnerHTML={{ __html: section.html }}
                              />
                            </section>
                          ))}
                        </div>
                      ) : Array.isArray(post.points) && post.points.length > 0 ? (
                        <ul className="mb-7 flex flex-col gap-7 last:mb-0">
                          {post.points.map((p, i) => (
                            <li key={i}>
                              <h2 className="font-raleway text-[32px] font-bold leading-tight text-black">{p.title}</h2>
                              {p.image && (
                                <div className="my-4 overflow-hidden rounded-[10px]">
                                  <Image
                                    src={p.image.src}
                                    alt={p.image.alt || p.title}
                                    width={1000}
                                    height={600}
                                    className="h-auto w-full"
                                  />
                                </div>
                              )}
                              <p className="mb-7 font-dmSans text-[16px] leading-[1.7] last:mb-0">{p.body}</p>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {/* Takeaways */}
                      {Array.isArray(post.takeaways) && post.takeaways.length > 0 && (
                        <>
                          <h2 className="font-raleway text-[32px] font-bold leading-tight text-black">Key takeaways</h2>
                          <ul className="mb-7 last:mb-0">
                            {post.takeaways.map((t, i) => (
                              <li
                                key={i}
                                className="relative pl-[30px] font-dmSans text-[16px] leading-[1.7] after:absolute after:left-[10px] after:top-3 after:h-[5px] after:w-[5px] after:rounded-[50%] after:bg-black"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      {post.internalLinks?.solution && post.internalLinks?.service && (
                        <>
                          <h2 className="font-raleway text-[32px] font-bold leading-tight text-black">Where to Go Next</h2>
                          <p className="mb-7 font-dmSans text-[16px] leading-[1.7]">
                            If you want help applying this playbook, explore our{" "}
                            <Link href={post.internalLinks.solution.href} className="font-semibold text-colorOrangyRed hover:text-black">
                              {post.internalLinks.solution.label}
                            </Link>{" "}
                            or start with the{" "}
                            <Link href={post.internalLinks.service.href} className="font-semibold text-colorOrangyRed hover:text-black">
                              {post.internalLinks.service.label}
                            </Link>
                            .
                          </p>
                        </>
                      )}

                      {relatedPosts.length > 0 && (
                        <>
                          <h2 className="font-raleway text-[32px] font-bold leading-tight text-black">Related Reading</h2>
                          <ul className="mb-7 flex flex-col gap-3">
                            {relatedPosts.map((related) => (
                              <li key={related.slug} className="font-dmSans text-[16px] leading-[1.7]">
                                <Link href={`/blogs/${related.slug}`} className="font-semibold text-black hover:text-colorOrangyRed">
                                  {related.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      {/* Closing */}
                      {post.closing && <p className="mb-7 font-dmSans text-[16px] leading-[1.7] last:mb-0">{post.closing}</p>}
                      {post.thanks && <p className="mb-7 font-dmSans text-[16px] leading-[1.7] last:mb-0">{post.thanks}</p>}

                      {post.cta && (
                        <aside className="my-10 rounded-[20px] bg-colorLinenRuffle p-8">
                          <h3 className="mb-2 font-raleway text-[22px] font-bold">
                            {post.cta.heading}
                          </h3>
                          <p className="mb-6 font-dmSans text-[15px] text-colorCodGray">
                            {post.cta.body}
                          </p>
                          <Link
                            href="/contact"
                            className="button inline-block rounded-[50px] border-2 border-black bg-black px-8 py-4 font-dmSans text-[15px] font-medium text-white transition-all duration-300 hover:border-colorOrangyRed hover:bg-colorOrangyRed"
                          >
                            {post.cta.label}
                          </Link>
                        </aside>
                      )}
                    </article>

                    {/* Post events */}
                    <div className="jos flex justify-between gap-x-8">
                      <div className="flex items-center gap-x-6">
                        <button className="inline-flex items-center gap-x-1 text-[#121212]">
                          <Image src="/assets/img_placeholder/th-1/icon-black-outline-thumb-up.svg" alt="like" width={24} height={24} />
                          {post.stats?.likes ?? 0}
                        </button>
                        <button className="inline-flex items-center gap-x-1 text-[#121212]">
                          <Image src="/assets/img_placeholder/th-1/icon-black-outline-chat-alt.svg" alt="comments" width={24} height={24} />
                          {post.stats?.comments ?? 0}
                        </button>
                      </div>
                      <div className="flex items-center gap-x-6">
                        <button className="inline-flex items-center gap-x-1 text-[#121212]">
                          <Image src="/assets/img_placeholder/th-1/icon-black-outline-share.svg" alt="share" width={24} height={24} />
                        </button>
                        <button className="inline-flex items-center gap-x-1 text-[#121212]">
                          <Image src="/assets/img_placeholder/th-1/icon-black-outline-inbox-in.svg" alt="save" width={24} height={24} />
                        </button>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="jos my-[30px] h-[1px] w-full bg-[#EAEDF0]" />

                    {/* Prev / Next */}
                    <div className="jos flex flex-col justify-between md:flex-row md:gap-x-10 xl:gap-x-24 xxl:gap-x-[196px]">
                      {prev ? (
                        <Link href={`/blogs/${prev.slug}`} className="group text-left">
                          <span className="inline-flex items-center gap-x-3 text-[21px] font-bold transition-all duration-300 group-hover:text-colorOrangyRed">
                            <Image src="/assets/img_placeholder/th-1/icon-black-cheveron-left.svg" alt="Previous post" width={24} height={24} />
                            Previous Play
                          </span>
                          <p>{prev.title}</p>
                        </Link>
                      ) : <span />}
                      {next && (
                        <Link href={`/blogs/${next.slug}`} className="group text-right">
                          <span className="inline-flex flex-row-reverse items-center gap-x-3 text-[21px] font-bold transition-all duration-300 group-hover:text-colorOrangyRed">
                            <Image src="/assets/img_placeholder/th-1/icon-black-cheveron-right.svg" alt="Next post" width={24} height={24} />
                            Next Play
                          </span>
                          <p>{next.title}</p>
                        </Link>
                      )}
                    </div>

                    {/* Comments */}
                    {Array.isArray(post.comments) && post.comments.length > 0 && (
                      <div className="jos">
                        <div className="mb-6 text-[24px] font-bold">
                          {post.comments.length} comment{post.comments.length > 1 ? "s" : ""} on this post:
                        </div>
                        <ul className="flex flex-col gap-y-[30px]">
                          {post.comments.map((c, i) => (
                            <li key={i} className="border-b border-[#EAEDF0] last:border-b-0">
                              <div className="flex gap-x-5">
                                <div className="h-[80px] w-[80px] overflow-hidden rounded-full">
                                  <Image src={c.avatar} alt={c.author} width={80} height={80} />
                                </div>
                                <div className="flex flex-1 flex-col gap-y-4">
                                  <div className="flex items-center justify-between gap-x-5">
                                    <div className="flex flex-col gap-y-1">
                                      <div className="font-bold">{c.author}</div>
                                      <div className="text-sm">{formatDate(c.date)}</div>
                                    </div>
                                    <button className="font-bold transition-all duration-300 hover:text-colorOrangyRed">
                                      Reply
                                    </button>
                                  </div>
                                  <p className="max-w-[616px]">{c.text}</p>
                                </div>
                              </div>

                              {/* Replies */}
                              {Array.isArray(c.replies) && c.replies.length > 0 && (
                                <ul className="mt-[30px] flex flex-col pl-8 sm:pl-32">
                                  {c.replies.map((r, ri) => (
                                    <li key={ri} className="border-t border-[#EAEDF0] py-[30px]">
                                      <div className="flex gap-x-5">
                                        <div className="h-[50px] w-[50px] overflow-hidden rounded-full">
                                          <Image src={r.avatar} alt={r.author} width={50} height={50} />
                                        </div>
                                        <div className="flex flex-1 flex-col gap-y-4">
                                          <div className="flex items-center justify-between gap-x-5">
                                            <div className="flex flex-col gap-y-1">
                                              <div className="font-bold">{r.author}</div>
                                              <div className="text-sm">{formatDate(r.date)}</div>
                                            </div>
                                            <button className="font-bold transition-all duration-300 hover:text-colorOrangyRed">
                                              Reply
                                            </button>
                                          </div>
                                          <p className="max-w-[536px]">{r.text}</p>
                                        </div>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Comment form – unchanged UI */}
                  <div className="jos">
                    <div className="mb-6 text-[24px] font-bold">Leave a Comment:</div>
                    <div className="order-1 block rounded-lg bg-white px-[30px] py-[50px] shadow-[0_4px_60px_0_rgba(0,0,0,0.1)] md:order-2">
                      <form action="#" method="post" className="flex flex-col gap-y-5">
                        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                          <div className="flex flex-col gap-y-[10px]">
                            <label htmlFor="comment-name" className="text-lg font-bold leading-[1.6]">Enter your name</label>
                            <input type="text" id="comment-name" placeholder="Adam Smith" className="placeholder:[#7F8995] rounded-[10px] border border-gray-300 bg-white px-6 py-[18px] font-semibold text-black outline-none transition-all focus:border-colorOrangyRed" required />
                          </div>
                          <div className="flex flex-col gap-y-[10px]">
                            <label htmlFor="comment-email" className="text-lg font-bold leading-[1.6]">Email address</label>
                            <input type="email" id="comment-email" placeholder="example@gmail.com" className="placeholder:[#7F8995] rounded-[10px] border border-gray-300 bg-white px-6 py-[18px] font-semibold text-black outline-none transition-all focus:border-colorOrangyRed" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                          <div className="flex flex-col gap-y-[10px]">
                            <label htmlFor="comment-message" className="text-lg font-bold leading-[1.6]">Message</label>
                            <textarea id="comment-message" className="placeholder:[#7F8995] min-h-[180px] rounded-[10px] border border-gray-300 bg-white px-6 py-[18px] font-semibold text-black outline-none transition-all focus:border-colorOrangyRed" placeholder="Write your message here..." required />
                          </div>
                        </div>
                        <div>
                          <button type="submit" className="button mt-5 rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white">
                            Send your message
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <aside className="jos flex flex-col gap-y-[30px]">
                  {/* Search – unchanged UI */}
                  <div>
                    <form action="/blogs" method="get" className="relative h-[60px]">
                      <input
                        type="search"
                        name="q"
                        placeholder="Search the playbook..."
                        className="h-full w-full rounded-[50px] border border-[#E1E1E1] bg-white py-[15px] pl-16 pr-8 text-lg outline-none transition-all focus:border-colorOrangyRed"
                        required={false}
                      />
                      <button type="submit" className="absolute left-[30px] top-0 h-full">
                        <Image src="/assets/img_placeholder/th-1/icon-black-search.svg" alt="search" width={20} height={20} />
                      </button>
                    </form>
                  </div>

                  {/* Categories */}
                  <div className="rounded-[10px] border border-[#EAEDF0] p-8">
                    <div className="relative mb-[30px] inline-block pb-[10px] text-lg font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black">
                      Categories
                    </div>
                      <ul>
                        {categories.map((c) => (
                        <li key={c.slug} className="mb-6 last:mb-0">
                          <Link href={`/blogs/category/${c.slug}`} className="text-black hover:text-colorOrangyRed">
                            {c.name} ({String(c.count).padStart(2, "0")})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recent posts */}
                  <div className="rounded-[10px] border border-[#EAEDF0] p-8">
                    <div className="relative mb-[30px] inline-block pb-[10px] text-lg font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black">
                      Recent Plays
                    </div>
                    <ul className="flex flex-col gap-y-6">
                      {recent.map((r) => (
                        <li key={r.slug} className="group flex flex-col items-center gap-x-4 gap-y-4 sm:flex-row">
                          <Link href={`/blogs/${r.slug}`} className="inline-block h-[150px] w-full overflow-hidden rounded-[5px] sm:h-[100px] sm:w-[150px]">
                            <Image
                              src={r.hero?.src || "/assets/img_placeholder/th-1/blog-recent-img-1.jpg"}
                              alt={r.hero?.alt || r.title}
                              width={150}
                              height={130}
                              className="h-full w-full scale-100 object-cover transition-all duration-300 group-hover:scale-105"
                            />
                          </Link>
                          <div className="flex w-full flex-col gap-y-3 sm:w-auto sm:flex-1">
                            <span className="flex items-center gap-[10px] text-sm">
                              <div className="h-6 w-6">
                                <Image src="/assets/img_placeholder/th-1/icon-black-calendar.svg" alt="calendar" width={24} height={24} className="h-full w-full object-cover" />
                              </div>
                              {formatDate(r.date)}
                            </span>
                            <Link href={`/blogs/${r.slug}`} className="text-base font-bold hover:text-colorOrangyRed">
                              {r.title}
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  {Array.isArray(post.tags) && post.tags.length > 0 && (
                    <div className="rounded-[10px] border border-[#EAEDF0] p-8">
                      <div className="relative mb-[30px] inline-block pb-[10px] text-lg font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black">
                        Tags
                      </div>
                      <ul className="flex flex-wrap gap-x-2 gap-y-4">
                        {post.tags.map((tag) => (
                          <li key={tag}>
                            <Link
                              href={`/blogs?tag=${encodeURIComponent(tag)}`}
                              className="inline-block rounded-[55px] bg-black bg-opacity-5 px-5 py-1 hover:bg-colorOrangyRed hover:text-white"
                            >
                              {tag}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Subscribe – unchanged UI */}
                  <div className="rounded-[10px] border border-[#EAEDF0] p-8">
                    <div className="relative mb-[30px] inline-block pb-[10px] text-lg font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black">
                      Get the Playbook
                    </div>
                    <p className="mb-3">Get our best playbooks delivered to your inbox. No fluff, just actionable strategies.</p>
                    <form action="#" method="post" className="flex flex-col">
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        className="h-[60px] w-full rounded-[50px] border border-colorCodGray bg-transparent px-10 py-[15px] text-lg outline-none transition-all placeholder:text-black focus:border-colorOrangyRed"
                        required
                      />
                      <button
                        type="submit"
                        className="button mt-5 block rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white"
                      >
                        Subscribe
                      </button>
                    </form>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer_01 />
    </>
  );
}
