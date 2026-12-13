import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Terms", description: "Terms for using AI PowerHub tools and services.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <div className="site-shell"><Navbar /><main className="section"><article className="section-inner legal-copy"><div className="eyebrow">AI PowerHub</div><h1>Terms</h1><p>AI PowerHub provides AI-assisted tools for informational and productivity use. You are responsible for reviewing generated content before relying on, publishing, or sharing it.</p><p>Use only content you have permission to process. Do not submit harmful content or sensitive personal information unless the configured AI and storage providers are appropriate for it. AI output can be incomplete or incorrect.</p><p>Service availability depends on the Firebase, AI provider, and document extraction configuration supplied by the operator. Paid plan comparison values do not create a subscription or guarantee service levels.</p><p>This is a terms template, not legal advice. The operator should publish legally reviewed terms before opening the service to customers.</p></article></main><SiteFooter /></div>;
}