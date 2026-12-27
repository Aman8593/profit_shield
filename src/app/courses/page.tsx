import coursesData from "@/content/courses.json";
import { CourseCard } from "@/components/courses/CourseCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { CourseContent } from "@/types/content";
import { getMetadata } from "@/lib/seo";

const courses = coursesData as CourseContent[];
export const metadata = getMetadata("Stock Market Courses in Nagpur","Explore stock market education courses offered through the Profit Shield learning programme.","/courses",["stock market courses Nagpur","share market course Nagpur"]);

export default function CoursesPage() {
  const published = courses.filter((course) => course.published);
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Courses</span><h1>Structured courses for every learning stage</h1><p>Explore the current sample course programme. Details marked for owner review should be verified before publication.</p></div></section>
      <section className="section"><div className="container"><SectionHeading eyebrow="Profit Shield programme" title="Choose your area of study" description="Courses below are editable starter programmes and may change based on verified institute offerings."/><div className="course-grid">{published.map((course) => <CourseCard course={course} key={course.slug}/>)}</div></div></section>
    </div>
  );
}
