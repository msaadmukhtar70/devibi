import Link from "next/link";

export default function Breadcrumb({ title, items, titleClassName = "" }) {
  return (
    <section id="section-breadcrumb">
      <div className="breadcrumb-wrapper">
        <div className="global-container">
          <div className="breadcrumb-block">
            <h1 className={`breadcrumb-title font-raleway ${titleClassName}`.trim()}>
              {title}
            </h1>
            <nav aria-label="Breadcrumb">
              <ol
                className="breadcrumb-nav"
                itemScope
                itemType="https://schema.org/BreadcrumbList"
              >
                {items.map((item, index) => {
                  const isCurrent = index === items.length - 1;

                  return (
                    <li
                      key={`${item.label}-${index}`}
                      itemProp="itemListElement"
                      itemScope
                      itemType="https://schema.org/ListItem"
                    >
                      {item.href && !isCurrent ? (
                        <Link href={item.href} itemProp="item">
                          <span itemProp="name">{item.label}</span>
                        </Link>
                      ) : (
                        <span itemProp="name" aria-current={isCurrent ? "page" : undefined}>
                          {item.label}
                        </span>
                      )}
                      <meta itemProp="position" content={String(index + 1)} />
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
