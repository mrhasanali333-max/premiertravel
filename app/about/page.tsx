import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "About", description: "Learn about AI PowerHub, one platform for practical AI tools.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <div className="site-shell"><Navbar /><main className="section"><article className="section-inner legal-copy"><div className="eyebrow">About AI PowerHub</div><h1>One platform. All AI tools.</h1><p>AI PowerHub brings practical AI workflows together so people can move between writing, study, document, coding, and productivity tasks in one place.</p><p>The platform connects to AI and Firebase services configured by its operator. Tool availability depends on those services being configured. Generated content should be reviewed before it is relied on or shared.</p><p>We do not publish fabricated customer testimonials, claim live integrations that are not configured, or accept payments through this application.</p><Link className="button button-primary" href="/tools">Explore AI Tools</Link></article></main><SiteFooter /></div>;
}
