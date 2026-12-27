import { Mail, MapPin, Phone, Clock } from "lucide-react";
import site from "@/content/site.json";
import { ContactForm } from "@/components/contact/ContactForm";
import { getMetadata } from "@/lib/seo";

export const metadata = getMetadata("Contact Profit Shield","Enquire about stock market courses and classes at Profit Shield in Nagpur.","/contact");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ course?:string }> }) {
  const params = await searchParams;
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Contact Us</span><h1>Talk to Profit Shield</h1><p>Ask about course options, batch availability and learning paths.</p></div></section>
      <section className="section"><div className="container contact-layout">
        <aside className="contact-information"><span className="eyebrow">Get in touch</span><h2>We are here to help you choose the right learning direction.</h2><div className="contact-details">
          {site.phone && <div><Phone size={20}/><span><small>Phone</small>{site.phone.split(",").map((phone, index) => <span key={phone.trim()}>{index > 0 && " / "}<a href={`tel:${phone.trim()}`}>{phone.trim()}</a></span>)}</span></div>}
          {(site.whatsapp || site.phone) && <div><Phone size={20}/><span><small>WhatsApp</small><a href={`https://wa.me/${(site.whatsapp || site.phone.split(",")[0]).replace(/[^0-9]/g,"")}?text=${encodeURIComponent("Hello Profit Shield, I am interested in your stock market courses. Please share the details.")}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></span></div>}
          {site.email && <div><Mail size={20}/><span><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></span></div>}
          {(site.address || site.city) && <div><MapPin size={20}/><span><small>Address</small><address>{site.address ? `${site.address}, ` : ""}{site.city}, {site.state}, {site.country}</address></span></div>}
          {site.openingHours && <div><Clock size={20}/><span><small>Working hours</small><span>{site.openingHours}</span></span></div>}
        </div>{site.mapUrl && <a className="text-link" href={site.mapUrl} target="_blank" rel="noreferrer">Get directions</a>}{site.mapEmbedUrl && <iframe className="contact-map" src={site.mapEmbedUrl} title="Profit Shield location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>}</aside>
        <div className="contact-form-wrap"><span className="eyebrow">Course enquiry</span><h2>Send us a message</h2><ContactForm initialCourse={params.course}/></div>
      </div></section>
    </div>
  );
}
