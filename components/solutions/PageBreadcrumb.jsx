import Link from "next/link";

export default function PageBreadcrumb({ items, dark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="pb-6 pt-2">
      <div
        className={`inline-flex max-w-full rounded-full border p-2 shadow-[0_10px_28px_rgba(25,25,25,0.05)] backdrop-blur-sm ${
          dark
            ? "border-white/12 bg-white/10"
            : "border-black/8 bg-white/72"
        }`}
      >
        <ol
          className={`flex flex-wrap items-center gap-1.5 font-dmSans text-[13px] font-semibold ${
            dark ? "text-white/65" : "text-black/62"
          }`}
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-2"
                itemScope
                itemType="https://schema.org/ListItem"
                itemProp="itemListElement"
              >
                {item.href && !isCurrent ? (
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-1.5 transition-colors hover:text-colorOrangyRed ${
                      dark ? "text-white/75" : "text-black/62"
                    }`}
                    itemProp="item"
                  >
                    <span itemProp="name">{item.label}</span>
                  </Link>
                ) : (
                  <span
                    className={
                      isCurrent
                        ? dark
                          ? "rounded-full bg-white/14 px-3 py-1.5 text-white"
                          : "rounded-full bg-black px-3 py-1.5 text-white"
                        : undefined
                    }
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
                    className={dark ? "px-1 text-white/35" : "px-1 text-black/28"}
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
  );
}
