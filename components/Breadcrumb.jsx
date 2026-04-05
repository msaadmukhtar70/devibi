import Link from "next/link";

export default function Breadcrumb({ title, items, titleClassName = "" }) {
  return (
    <section
      id="section-breadcrumb"
      className="relative overflow-hidden bg-transparent pb-6 pt-28 sm:pt-32 lg:pb-8 lg:pt-36"
    >
      <div className="global-container px-4">
        <div className="liquid-glass relative overflow-hidden rounded-[28px] px-5 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
          <div className="absolute inset-x-0 top-0 h-px bg-white/70" />

          <div className="relative z-[1] max-w-4xl">
            <nav aria-label="Breadcrumb" className="flex">
              <div className="inline-flex max-w-full rounded-full border border-black/8 bg-white/72 p-2 shadow-[0_10px_28px_rgba(25,25,25,0.05)] backdrop-blur-sm">
                <ol
                  className="flex flex-wrap items-center gap-1.5 font-dmSans text-[13px] font-semibold text-black/60"
                  itemScope
                  itemType="https://schema.org/BreadcrumbList"
                >
                  {items.map((item, index) => {
                    const isCurrent = index === items.length - 1;

                    return (
                      <li
                        key={`${item.label}-${index}`}
                        className="flex items-center gap-1.5"
                        itemProp="itemListElement"
                        itemScope
                        itemType="https://schema.org/ListItem"
                      >
                        {item.href && !isCurrent ? (
                          <Link
                            href={item.href}
                            className="rounded-full px-3 py-1.5 text-black/60 transition-colors duration-200 hover:text-colorOrangyRed"
                            itemProp="item"
                          >
                            <span itemProp="name">{item.label}</span>
                          </Link>
                        ) : (
                          <span
                            className="rounded-full bg-black px-3 py-1.5 text-white"
                            itemProp="name"
                            aria-current={isCurrent ? "page" : undefined}
                          >
                            {item.label}
                          </span>
                        )}
                        <meta itemProp="position" content={String(index + 1)} />
                        {index < items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="px-1 text-black/28"
                          >
                            /
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </nav>

            <h1
              className={`mt-5 max-w-[16ch] text-left text-black ${titleClassName}`.trim()}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
