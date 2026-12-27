import Link from "next/link";
import { ArrowRight, ChartCandlestick } from "lucide-react";
import type { CourseContent } from "@/types/content";

export function CourseCard({ course }: { course: CourseContent }) {
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="course-icon"><ChartCandlestick size={24} /></span>
        <span className={`level level-${course.level.toLowerCase()}`}>{course.level}</span>
      </div>
      <p className="course-category">{course.category}</p>
      <h3>{course.title}</h3>
      <p className="course-description">{course.description}</p>
      <div className="topic-list">
        {course.modules.slice(0, 3).flatMap((module) => module.topics).slice(0, 4).map((topic) => <span key={topic}>{topic}</span>)}
      </div>
      <div className="course-card-actions">
        <Link className="text-link" href={`/courses/${course.slug}`}>View details <ArrowRight size={16} /></Link>
        <Link className="course-enquire" href={`/contact?course=${encodeURIComponent(course.title)}`}>Enquire</Link>
      </div>
    </article>
  );
}
