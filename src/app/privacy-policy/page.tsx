import legal from "@/content/legal.json";
import { getMetadata } from "@/lib/seo";
export const metadata=getMetadata("Privacy Policy","Privacy policy for the Profit Shield website.","/privacy-policy");
export default function PrivacyPage(){return <div><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Legal</span><h1>{legal.privacy.title}</h1></div></section><section className="section"><div className="container legal-content"><p className="legal-review">{legal.privacy.updated}</p>{legal.privacy.sections.map((section)=><section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></section></div>}
