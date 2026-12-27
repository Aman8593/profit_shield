import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import about from "@/content/about.json";
import home from "@/content/home.json";
import trainersContent from "@/content/trainers.json";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getMetadata } from "@/lib/seo";
import type { TrainerContent } from "@/types/content";

export const metadata = getMetadata("About Profit Shield","Learn about the Profit Shield approach to structured stock market education in Nagpur.","/about");

export default function AboutPage() {
  const trainer = trainersContent[0] as TrainerContent | undefined;

  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">About Us</span><h1>{about.intro.title}</h1><p>{about.intro.description}</p></div></section>
      <section className="section"><div className="container about-story"><div><SectionHeading eyebrow="Our story" title={about.story.title}/>{about.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="about-values"><article><span>01</span><h2>{about.vision.title}</h2><p>{about.vision.text}</p></article><article><span>02</span><h2>{about.mission.title}</h2><p>{about.mission.text}</p></article></div></div></section>
      {trainer && <section id="trainer" className="section section-soft trainer-about-section"><div className="container trainer-about">
        {trainer.photo && <Image className="trainer-about-photo" src={trainer.photo} alt={`Trainer ${trainer.name}`} width={1024} height={1024} />}
        <div className="trainer-about-copy">
          <span className="eyebrow">Meet your trainer</span>
          <h2>{trainer.name}</h2>
          <p className="trainer-about-role">{trainer.designation} · {trainer.experience} of experience</p>
          {trainer.biography?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul>{trainer.expertise.map((item) => <li key={item}><Check size={18}/><span>{item}</span></li>)}</ul>
        </div>
      </div></section>}
      <section className="section section-soft"><div className="container"><SectionHeading eyebrow="How we teach" title={about.philosophy.title} align="center"/><div className="philosophy-grid">{about.philosophy.items.map((item,index) => <article key={item}><span>0{index+1}</span><h3>{item}</h3></article>)}</div></div></section>
      <section className="section"><div className="container methodology-grid">{home.methodology.steps.map((step,index) => <article key={step.title}><span>{index+1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
      <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow eyebrow-light">Get in touch</span><h2>{about.cta.title}</h2><p>{about.cta.description}</p></div><Link className="button button-light" href={about.cta.href}>{about.cta.label}<ArrowRight size={18}/></Link></div></section>
    </div>
  );
}
