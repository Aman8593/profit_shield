import Link from "next/link";
import articlesData from "@/content/blog.json";
import type { ArticleContent } from "@/types/content";
import { getMetadata } from "@/lib/seo";

const articles = articlesData as ArticleContent[];
export const metadata = getMetadata("Stock Market Education Blog","Read educational articles about stock market basics, analysis and risk.","/blog");

export default function BlogPage() {
  const published = articles.filter((article) => article.published);
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Blog</span><h1>Stock market education</h1><p>Educational articles and learning guides from Profit Shield.</p></div></section>
      <section className="section"><div className="container">{published.length === 0 ? <div className="empty-state"><h2>Articles coming soon</h2><p>Starter articles should be reviewed and published only when genuinely useful and accurate.</p></div> : <div className="blog-grid">{published.map((article) => <article className="blog-card" key={article.slug}><div className="blog-thumb">{article.thumbnail ? <img src={article.thumbnail} alt="" loading="lazy"/> : <span>{article.category}</span>}</div><div className="blog-card-body"><span>{article.category}</span><h2>{article.title}</h2><p>{article.description}</p><div><time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-IN",{year:"numeric",month:"long",day:"numeric"})}</time><Link href={`/blog/${article.slug}`}>Read article</Link></div></div></article>)}</div>}</div></section>
    </div>
  );
}
