import legal from "@/content/legal.json";
import { getMetadata } from "@/lib/seo";
export const metadata=getMetadata("Terms and Conditions","Terms and conditions for using the Profit Shield website.","/terms-and-conditions");
export default function TermsPage(){return <div><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Legal</span><h1>{legal.terms.title}</h1></div></section><section className="section"><div className="container legal-content"><p className="legal-review">{legal.terms.updated}</p>{legal.terms.sections.map((section)=><section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></section></div>}
