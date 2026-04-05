import Header_01 from "@/components/header/Header_01";
import Footer_01 from "@/components/footer/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_CATEGORIES, getBlogCategory, getBlogsByCategory } from "@/lib/blogs";
import { breadcrumbLD, itemListLD } from "@/lib/jsonld";
import { baseMeta, urlFor } from "@/lib/seo/meta";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const revalidate = 86400;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }) {
  const category = getBlogCategory(params.slug);
  if (!category) return {};

  const canonical = urlFor(`/blogs/category/${params.slug}`);
  return baseMeta({
    title: category.metaTitle,
    description: category.description,
    canonical,
  });
}

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Page({ params }) {
  const category = getBlogCategory(params.slug);
  if (!category) return notFound();

  const posts = getBlogsByCategory(params.slug).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const crumbs = breadcrumbLD([
    { name: "Home", item: "/" },
    { name: "Blog", item: "/blogs" },
    { name: category.name, item: `/blogs/category/${params.slug}` },
  ]);
  const list = itemListLD(
    posts.map((post) => ({
      name: post.title,
      url: `/blogs/${post.slug}`,
    }))
  );

  return (
    <>
      <Header_01 />
      <main className="main-wrapper relative overflow-hidden">
        <Breadcrumb
          title={category.h1}
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blogs" },
            { label: category.name },
          ]}
        />

        <section className="blog-section">
          <div className="pb-40 xl:pb-[220px]">
            <div className="global-container">
              <div className="mb-10 rounded-[20px] bg-colorLinenRuffle p-6 lg:mb-14 lg:p-8">
                <p className="font-dmSans text-[18px] leading-[1.7] text-black">
                  {category.description} Explore how we work with this audience on our{" "}
                  <Link href={category.solutionHref} className="font-semibold text-colorOrangyRed hover:text-black">
                    {category.solutionLabel}
                  </Link>{" "}
                  page.
                </p>
              </div>

              {posts.length > 0 ? (
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                  {posts.map((post, index) => (
                    <li
                      key={post.slug}
                      className="jos group overflow-hidden rounded-[20px] bg-white ring-1 ring-black/10 shadow-sm transition-transform duration-300 hover:-translate-y-2 hover:shadow-md"
                      data-jos-animation="fade-up"
                      data-jos-delay={`${(index + 1) * 0.1}`}
                    >
                      <Link href={`/blogs/${post.slug}`} className="block overflow-hidden">
                        <Image
                          src={post.hero?.src || "/assets/img_placeholder/th-1/blog-recent-img-1.jpg"}
                          alt={post.hero?.alt || post.title}
                          width={856}
                          height={540}
                          className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>
                      <div className="p-6 lg:p-8">
                        <p className="font-dmSans text-[14px] leading-[1.6] text-colorCodGray">
                          {formatDate(post.date)}
                        </p>
                        <h2 className="mt-3 font-raleway text-[24px] font-semibold leading-snug text-black">
                          <Link href={`/blogs/${post.slug}`} className="hover:text-colorOrangyRed">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-3 font-dmSans text-[16px] leading-[1.7] text-black">
                          {post.excerpt}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-[20px] border border-black/10 bg-white p-8">
                  <h2 className="font-raleway text-[24px] font-semibold leading-snug text-black">
                    Fresh posts for this category are on the way.
                  </h2>
                  <p className="mt-3 font-dmSans text-[16px] leading-[1.7] text-black">
                    In the meantime, you can explore our relevant solution page to see the types of products and
                    workflows we already help teams ship.
                  </p>
                </div>
              )}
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
