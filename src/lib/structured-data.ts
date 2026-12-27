import site from "@/content/site.json";
import { getSiteUrl } from "@/lib/seo";
import type { SiteContent } from "@/types/content";

const siteData = site as SiteContent;

export function organizationSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    description: site.description,
    url: getSiteUrl(),
    logo: site.logo ? `${getSiteUrl()}${site.logo}` : undefined,
  };
  if (siteData.phone) schema.telephone = siteData.phone.split(",")[0].trim();
  if (siteData.email) schema.email = siteData.email;
  if (siteData.social.length) schema.sameAs = siteData.social.map((item) => item.href);
  if (site.address) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "IN",
    };
  } else {
    schema.address = {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "IN",
    };
  }
  return JSON.stringify(schema);
}

export function breadcrumbSchema(items: { name: string; item: string }[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getSiteUrl()}${item.item}`,
    })),
  });
}
