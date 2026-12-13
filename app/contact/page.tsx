import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Contact", description: "Contact the AI PowerHub team.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return <div className="site-shell"><Navbar /><main className="section"><article className="section-inner legal-copy"><div className="eyebrow">Contact</div><h1>Get in touch</h1><p>For questions about the platform, setup, or account access, contact the service operator.</p>{email ? <p><a className="button button-primary" href={`mailto:${email}`}>Email {email}</a></p> : <div className="inline-note" role="status">A support address has not been configured. Set NEXT_PUBLIC_CONTACT_EMAIL before launch.</div>}</article></main><SiteFooter /></div>;
}
