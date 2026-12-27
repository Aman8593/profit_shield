import type { Metadata } from "next";
import site from "@/content/site.json";

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function getMetadata(title: string, description: string, path = "", keywords: string[] = []): Metadata {
  const url = `${getSiteUrl()}${path}`;
  return {
    title: site.browserTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
