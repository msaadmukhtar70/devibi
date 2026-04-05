const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.devibi.com";

function withBrand(title = "") {
  if (!title) return "Devibi";
  return /\|\s*Devibi$/.test(title) ? title : `${title} | Devibi`;
}

export function urlFor(path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE}${clean}`;
}

export function baseMeta({ title, description, canonical, image, type = "website" }) {
  const brandedTitle = withBrand(title);

  return {
    title: brandedTitle,
    description,
    alternates: { canonical },
    openGraph: {
      title: brandedTitle,
      description,
      url: canonical,
      siteName: "Devibi",
      type,
      images: image ? [{ url: image, width: 1200, height: 630, alt: brandedTitle }] : []
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: image ? [image] : []
    },
    robots: { index: true, follow: true }
  };
}
