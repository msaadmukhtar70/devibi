import Link from "next/link";

export default function PageBreadcrumb({ items, dark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="py-6">
      <ol
        className={`flex flex-wrap items-center gap-2 font-dmSans text-[14px] ${
          dark ? "text-white/65" : "text-colorCodGray/70"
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
                  className={`transition-colors hover:text-colorOrangyRed ${
                    dark ? "text-white/70" : ""
                  }`}
                  itemProp="item"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span
                  className={isCurrent ? (dark ? "text-white" : "text-black") : undefined}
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
                  className={dark ? "text-white/35" : "text-colorCodGray/40"}
                >
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
