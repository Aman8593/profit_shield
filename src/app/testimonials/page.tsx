import testimonials from "@/content/testimonials.json";
import { getMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { TestimonialContent } from "@/types/content";

const testimonialsList = testimonials as TestimonialContent[];

export const metadata = getMetadata("Student Testimonials","Genuine student feedback for Profit Shield will be displayed here when supplied.","/testimonials");

export default function TestimonialsPage() {
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Testimonials</span><h1>Student feedback</h1><p>Verified student experiences will be published here as they are supplied.</p></div></section>
      <section className="section"><div className="container"><SectionHeading eyebrow="Learner experiences" title="Genuine feedback only" description="No testimonials are displayed until genuine, approved feedback is available."/>{testimonialsList.length === 0 && <div className="empty-state"><h2>Testimonials will appear here</h2><p>Profit Shield has not supplied any student testimonials yet.</p></div>}<div className="testimonial-grid">{testimonialsList.map((item) => <article className="testimonial-card" key={item.name}><p>{item.review}</p><h3>{item.name}</h3><span>{item.course}</span></article>)}</div></div></section>
    </div>
  );
}
