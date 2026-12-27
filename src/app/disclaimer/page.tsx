import legal from "@/content/legal.json";
import { getMetadata } from "@/lib/seo";
export const metadata=getMetadata("Market Risk Disclaimer","Important educational and market-risk information for Profit Shield visitors.","/disclaimer");
export default function DisclaimerPage(){return <div><section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Risk information</span><h1>{legal.disclaimer.title}</h1><p>{legal.disclaimer.updated}</p></div></section><section className="section"><div className="container legal-content">{legal.disclaimer.sections.map((section)=><section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></section></div>}
