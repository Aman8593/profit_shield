import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import articlesData from "@/content/blog.json";
import type { ArticleContent } from "@/types/content";
import { breadcrumbSchema } from "@/lib/structured-data";
import site from "@/content/site.json";

const articles = articlesData as ArticleContent[];

export function generateStaticParams() {
  return articles.filter((article) => article.published).map((article) => ({slug:article.slug}));
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params;
  const article=articles.find((item)=>item.slug===slug&&item.published);
  if(!article)return {};
  return {title:site.browserTitle,description:article.seo.description,keywords:article.seo.keywords,alternates:{canonical:`${process.env.NEXT_PUBLIC_SITE_URL||""}/blog/${article.slug}`},openGraph:{title:article.seo.title,description:article.seo.description}};
}

export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const article=articles.find((item)=>item.slug===slug&&item.published);
  if(!article)notFound();
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:breadcrumbSchema([{name:"Home",item:"/"},{name:"Blog",item:"/blog"},{name:article.title,item:`/blog/${article.slug}`}])}}/>
      <header className="article-header"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{article.title}</span></nav><span className="eyebrow eyebrow-light">{article.category}</span><h1>{article.title}</h1><p>{article.description}</p><div className="article-meta"><span>By {article.author}</span><time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-IN",{year:"numeric",month:"long",day:"numeric"})}</time></div></div></header>
      <div className="container article-layout"><div className="article-content">{article.content.map((block,index)=>{
        if(block.type==="heading") return block.level===3?<h3 key={index}>{block.text}</h3>:<h2 key={index}>{block.text}</h2>;
        if(block.type==="paragraph")return <p key={index}>{block.text}</p>;
        if(block.type==="list")return <ul key={index}>{block.items?.map((item)=><li key={item}>{item}</li>)}</ul>;
        if(block.type==="image")return <img key={index} src={block.src} alt={block.alt||""} loading="lazy"/>;
        return null;
      })}</div></div>
    </article>
  );
}
