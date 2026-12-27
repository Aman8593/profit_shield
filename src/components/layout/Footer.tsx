import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import site from "@/content/site.json";
import navigation from "@/content/navigation.json";
import courses from "@/content/courses.json";
import { Logo } from "@/components/common/Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo inverse />
          <p className="footer-description">{site.description}</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>{navigation.primary.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Courses</h2>
          <ul>{courses.filter((course) => course.published).map((course) => <li key={course.slug}><Link href={`/courses/${course.slug}`}>{course.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul className="footer-contact">
            {site.address && <li><MapPin size={16} /><span>{site.address}, {site.city}</span></li>}
            {site.phone && <li><Phone size={16} /><span>{site.phone.split(",").map((phone, index) => <a key={phone.trim()} href={`tel:${phone.trim()}`}>{index > 0 ? " / " : ""}{phone.trim()}</a>)}</span></li>}
            {site.email && <li><Mail size={16} /><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          </ul>
          <div className="footer-legal"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms</Link><Link href="/disclaimer">Disclaimer</Link></div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="footer-risk">{site.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
