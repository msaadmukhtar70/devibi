'use client';

import { useSearchParams } from 'next/navigation';
import Image from "next/image";
import Link from "next/link";

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogsClient({ allBlogs }) {
  const searchParams = useSearchParams();

  const q = (searchParams?.get('q') || "").toString().trim().toLowerCase();
  const category = (searchParams?.get('category') || "").toString().trim().toLowerCase();
  const tag = (searchParams?.get('tag') || "").toString().trim().toLowerCase();
  const currentPageParam = parseInt(searchParams?.get('page') || "1", 10);

  const sorted = [...allBlogs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const list = sorted.filter((p) => {
    const inCategory = category ? p.category.toLowerCase() === category : true;
    const hasTag = tag
      ? (p.tags || []).some((t) => t.toLowerCase() === tag)
      : true;
    const matchesQuery = q
      ? p.title.toLowerCase().includes(q)
      : true;
    return inCategory && hasTag && matchesQuery;
  });

  const perPage = 6;
  const pageCount = Math.max(1, Math.ceil(list.length / perPage));
  const currentPage = Math.min(
    Math.max(currentPageParam || 1, 1),
    pageCount
  );
  const start = (currentPage - 1) * perPage;
  const pageItems = list.slice(start, start + perPage);

  const baseQuery = new URLSearchParams();
  if (q) baseQuery.set("q", q);
  if (category) baseQuery.set("category", category);
  if (tag) baseQuery.set("tag", tag);

  const createPageUrl = (pageNum) => {
    const sp = new URLSearchParams(baseQuery);
    if (pageNum > 1) sp.set("page", String(pageNum));
    const queryString = sp.toString();
    return `/blogs${queryString ? `?${queryString}` : ''}`;
  };

  const prevHref = currentPage <= 1 ? null : createPageUrl(currentPage - 1);
  const nextHref = currentPage >= pageCount ? null : createPageUrl(currentPage + 1);

  return (
    <>
      <ul className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {pageItems.length === 0 && (
          <li className="liquid-glass rounded-[28px] p-10 text-center xl:col-span-2">
            No posts found.
          </li>
        )}

        {pageItems.map((p) => (
          <li
            key={p.slug}
            className="jos group"
            data-jos_animation="fade-up"
          >
            <article className="liquid-glass h-full overflow-hidden rounded-[28px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(25,25,25,0.10)]">
              <Link href={`/blogs/${p.slug}`} className="block overflow-hidden">
                <Image
                  src={p.hero?.src || "/assets/img_placeholder/th-1/blog-main-1.jpg"}
                  alt={p.hero?.alt || p.title}
                  width={856}
                  height={540}
                  className="h-[260px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="p-6 lg:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/blogs?category=${p.category}`}
                    className="rounded-full border border-black/10 bg-white/78 px-3 py-1.5 font-dmSans text-[11px] font-semibold uppercase tracking-[0.12em] text-black/72 transition-colors hover:text-colorOrangyRed"
                  >
                    {p.categoryLabel || p.category}
                  </Link>
                  <span className="font-dmSans text-[12px] font-semibold uppercase tracking-[0.12em] text-black/40">
                    {formatDate(p.date)}
                  </span>
                </div>

                <h2 className="mt-5 font-raleway text-[28px] font-bold leading-[1.15] text-black transition-colors group-hover:text-colorOrangyRed">
                  <Link href={`/blogs/${p.slug}`}>{p.title}</Link>
                </h2>

                {p.excerpt ? (
                  <p className="mt-4 font-dmSans text-[16px] leading-[1.7] text-black/72">
                    {p.excerpt}
                  </p>
                ) : null}

                <Link
                  href={`/blogs/${p.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-dmSans text-[15px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                >
                  Read article
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {pageCount > 1 && (
        <nav className="jos mt-10 flex justify-center" data-jos_animation="fade">
          <ul className="flex flex-wrap gap-3">
            <li>
              {prevHref ? (
                <Link
                  href={prevHref}
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-black/10 bg-white/80 font-dmSans text-[14px] font-semibold transition-all hover:bg-black hover:text-white"
                >
                  ←
                </Link>
              ) : (
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-black/10 bg-white/60 font-dmSans text-[14px] font-semibold opacity-40">
                  ←
                </span>
              )}
            </li>

            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => {
              const href = createPageUrl(n);
              const isActive = n === currentPage;
              return (
                <li key={n}>
                  <Link
                    href={href}
                    className={`flex h-[46px] min-w-[46px] items-center justify-center rounded-full px-4 font-dmSans text-[14px] font-semibold transition-all ${
                      isActive
                        ? "bg-black text-white"
                        : "border border-black/10 bg-white/80 text-black hover:bg-black hover:text-white"
                    }`}
                  >
                    {n}
                  </Link>
                </li>
              );
            })}

            <li>
              {nextHref ? (
                <Link
                  href={nextHref}
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-black/10 bg-white/80 font-dmSans text-[14px] font-semibold transition-all hover:bg-black hover:text-white"
                >
                  →
                </Link>
              ) : (
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-black/10 bg-white/60 font-dmSans text-[14px] font-semibold opacity-40">
                  →
                </span>
              )}
            </li>
          </ul>
        </nav>
      )}
    </>
  );
}
