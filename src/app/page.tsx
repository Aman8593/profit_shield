import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import home from "@/content/home.json";
import coursesData from "@/content/courses.json";
import faqs from "@/content/faqs.json";
import seo from "@/content/seo.json";
import site from "@/content/site.json";
import { CourseCard } from "@/components/courses/CourseCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { LiveLearningPanel } from "@/components/common/LiveLearningPanel";
import type { CourseContent } from "@/types/content";
import { getMetadata } from "@/lib/seo";

const courses = coursesData as CourseContent[];

export const metadata = getMetadata(seo.home.title, seo.home.description, "", seo.home.keywords);

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">{home.hero.eyebrow}</span>
            <h1>{home.hero.title}</h1>
            <p className="hero-lead">{home.hero.highlight}</p>
            <p className="hero-description">{home.hero.description}</p>
            <div className="hero-actions">
              <Link className="button" href={home.hero.primaryCta.href}>{home.hero.primaryCta.label}<ArrowRight size={18} /></Link>
              <Link className="button button-outline-light" href={home.hero.secondaryCta.href}>{home.hero.secondaryCta.label}</Link>
            </div>
          </div>
          <div className="market-visual" aria-label="Decorative market chart illustration">
            <div className="market-card">
              <div className="market-card-head"><span>Market Learning</span><span className="live-dot">Study mode</span></div>
              <div className="chart-area">
                <svg viewBox="0 0 520 260" role="img" aria-label="Decorative rising line chart">
                  <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#31c48d" stopOpacity=".25"/><stop offset="100%" stopColor="#31c48d" stopOpacity="0"/></linearGradient></defs>
                  <g className="grid-lines"><line x1="20" y1="60" x2="500" y2="60"/><line x1="20" y1="120" x2="500" y2="120"/><line x1="20" y1="180" x2="500" y2="180"/><line x1="20" y1="240" x2="500" y2="240"/></g>
                  <path className="chart-fill" d="M20 220 C70 205,90 210,130 180 C170 150,190 170,230 130 C270 90,300 125,340 92 C390 54,420 76,500 28 L500 240 L20 240 Z"/>
                  <path className="chart-line" d="M20 220 C70 205,90 210,130 180 C170 150,190 170,230 130 C270 90,300 125,340 92 C390 54,420 76,500 28"/>
                </svg>
              </div>
              <div className="market-card-foot"><span><b>Concepts</b><small>Structured</small></span><span><b>Analysis</b><small>Practical</small></span><span><b>Risk</b><small>Responsible</small></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Learning approach">
        <div className="container trust-strip-inner">
          {home.trust.points.slice(0,4).map((point) => <div key={point}><Check size={17} /><span>{point}</span></div>)}
        </div>
      </section>

      <section className="section">
        <div className="container introduction-grid">
          <div>
            <SectionHeading eyebrow={home.trust.eyebrow} title={home.trust.title} />
          </div>
          <div className="introduction-copy">
            <p>{home.trust.description}</p>
            <div className="check-grid">{home.trust.points.map((point) => <span key={point}><Check size={16}/>{point}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading-row"><SectionHeading eyebrow="Our Courses" title="Explore structured market learning" description="Choose a course direction and learn the concepts behind market analysis."/><Link className="text-link" href="/courses">View all courses <ArrowRight size={16}/></Link></div>
          <div className="course-grid">{courses.filter((course) => course.featured).slice(0,4).map((course) => <CourseCard key={course.slug} course={course}/>)}</div>
        </div>
      </section>

      <LiveLearningPanel />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={home.why.eyebrow} title={home.why.title} description={home.why.description} align="center"/>
          <div className="advantage-grid">
            {home.why.items.map((item, index) => <article className="advantage-card" key={item.title}><span className="advantage-number">0{index+1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section methodology-section">
        <div className="container">
          <SectionHeading eyebrow={home.methodology.eyebrow} title={home.methodology.title} align="center"/>
          <div className="methodology-grid">{home.methodology.steps.map((step,index) => <article key={step.title}><span>{index+1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container faq-grid">
          <div><SectionHeading eyebrow="Frequently asked questions" title="Clear answers before you begin"/><p className="faq-intro">Explore common questions about learning the stock market at Profit Shield.</p><Link className="button button-secondary" href="/contact">Ask a question</Link></div>
          <FAQAccordion items={faqs}/>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <div><span className="eyebrow eyebrow-light">Start learning</span><h2>{home.finalCta.title}</h2><p>{home.finalCta.description}</p></div>
          <Link className="button button-light" href={home.finalCta.cta.href}>{home.finalCta.cta.label}<ArrowRight size={18}/></Link>
        </div>
      </section>
    </>
  );
}
