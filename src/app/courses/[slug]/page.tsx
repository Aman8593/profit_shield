import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Clock, IndianRupee, Monitor, ArrowRight } from "lucide-react";
import coursesData from "@/content/courses.json";
import type { CourseContent } from "@/types/content";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { CourseCard } from "@/components/courses/CourseCard";
import { breadcrumbSchema } from "@/lib/structured-data";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { LiveLearningPanel } from "@/components/common/LiveLearningPanel";
import site from "@/content/site.json";

const courses = coursesData as CourseContent[];

export function generateStaticParams() {
  return courses.filter((course) => course.published).map((course) => ({ slug:course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug:string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug && item.published);
  if (!course) return {};
  return { title:site.browserTitle, description:course.seo.description, keywords:course.seo.keywords, alternates:{ canonical:`${process.env.NEXT_PUBLIC_SITE_URL || ""}/courses/${course.slug}` }, openGraph:{title:course.seo.title,description:course.seo.description} };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug:string }> }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug && item.published);
  if (!course) notFound();
  const related = courses.filter((item) => item.published && item.slug !== course.slug).slice(0,3);
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:breadcrumbSchema([{name:"Home",item:"/"},{name:"Courses",item:"/courses"},{name:course.title,item:`/courses/${course.slug}`}])}}/>
      <section className="course-detail-hero">
        <div className="container course-detail-hero-grid">
          <div><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/courses">Courses</Link><span>/</span><span>{course.title}</span></nav><span className="eyebrow eyebrow-light">{course.category}</span><h1>{course.title}</h1><p>{course.subtitle}</p><Link className="button" href={`/contact?course=${encodeURIComponent(course.title)}`}>Enquire About This Course <ArrowRight size={18}/></Link></div>
          <aside className="course-summary"><span className="level level-light">{course.level}</span><dl>{course.duration && <div><dt><Clock size={18}/>Duration</dt><dd>{course.duration}</dd></div>} {course.fees && <div><dt><IndianRupee size={18}/>Fees</dt><dd>{course.fees}</dd></div>} {course.deliveryMode.map((mode) => <div key={mode}><dt><Monitor size={18}/>Format</dt><dd>{mode}</dd></div>)}</dl>{course.needsOwnerReview && <p className="review-note">Owner verification required for course details.</p>}</aside>
        </div>
      </section>
      <LiveLearningPanel compact />
      <section className="section"><div className="container course-detail-layout">
        <div className="course-detail-main">
          <section><span className="eyebrow">Course overview</span><h2>{course.title}</h2><p>{course.description}</p></section>
          <section className="detail-panel"><h2>Who should attend?</h2><div className="check-grid">{course.audience.map((item) => <span key={item}><Check size={16}/>{item}</span>)}</div></section>
          {course.prerequisites.length > 0 && <section className="detail-panel"><h2>Prerequisites</h2><ul className="simple-list">{course.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul></section>}
          <section><h2>What you will learn</h2><div className="outcomes-grid">{course.learningOutcomes.map((item) => <div key={item}><Check size={17}/><span>{item}</span></div>)}</div></section>
          <section><h2>Detailed curriculum</h2><div className="module-list">{course.modules.map((module,index) => <details key={module.title} open={index===0}><summary><span>{String(index+1).padStart(2,"0")} {module.title}</span></summary><div><ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></div></details>)}</div></section>
          {course.faqs.length > 0 && <section><h2>Course FAQs</h2><FAQAccordion items={course.faqs}/></section>}
        </div>
        <aside className="course-detail-aside"><h3>Course highlights</h3><ul>{course.highlights.map((item) => <li key={item}><Check size={16}/>{item}</li>)}</ul><Link className="button button-full" href={`/contact?course=${encodeURIComponent(course.title)}`}>Enquire now</Link></aside>
      </div></section>
      {related.length > 0 && <section className="section section-soft"><div className="container"><span className="eyebrow">Continue learning</span><h2>Related courses</h2><div className="course-grid">{related.map((item) => <CourseCard course={item} key={item.slug}/>)}</div></div></section>}
      <WhatsAppButton courseName={course.title}/>
    </div>
  );
}
