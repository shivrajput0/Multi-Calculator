export const SITE_NAME = "Smart Calculator Hub";
export const SITE_DESCRIPTION =
  "Fast, free and accurate online calculators and converters — EMI, area, unit and live currency conversion.";

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function buildMeta({ title, description, path, type = "website" }: SeoInput) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: path },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];
}

export function canonicalLink(path: string) {
  return [{ rel: "canonical", href: path }];
}

export function jsonLdScript(data: unknown) {
  return [{ type: "application/ld+json", children: JSON.stringify(data) }];
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.href,
    })),
  };
}
