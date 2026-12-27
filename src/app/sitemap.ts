import type { MetadataRoute } from "next";
import courses from "@/content/courses.json";
import articles from "@/content/blog.json";
import { getSiteUrl } from "@/lib/seo";
import type { ArticleContent } from "@/types/content";

const articleItems = articles as ArticleContent[];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const routes = ["","/about","/courses","/testimonials","/gallery","/videos","/blog","/contact","/privacy-policy","/terms-and-conditions","/disclaimer"];
  const pages = routes.map((route) => ({ url:`${base}${route}`, lastModified:new Date(), changeFrequency:"monthly" as const, priority:route === "" ? 1 : 0.7 }));
  const coursePages = courses.filter((course) => course.published).map((course) => ({ url:`${base}/courses/${course.slug}`, lastModified:new Date(), changeFrequency:"monthly" as const, priority:0.8 }));
  const articlePages = articleItems.filter((article) => article.published).map((article) => ({ url:`${base}/blog/${article.slug}`, lastModified:new Date(article.updatedAt), changeFrequency:"monthly" as const, priority:0.7 }));
  return [...pages, ...coursePages, ...articlePages];
}
