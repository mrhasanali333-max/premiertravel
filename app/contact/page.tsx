import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Contact | AI PowerHub",
  description: "Contact and support information for AI PowerHub.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="section"><div className="section-inner legal-page">
        <div className="simple-hero"><div className="eyebrow">Contact</div><h1>Support and feedback</h1><p>Use this page to prepare a support request. A real public contact address should be added before launch.</p></div>
        <div className="workspace-card contact-card"><h2>Before contacting support</h2><p className="muted-text">Include the page or tool name, a brief description of the issue, and any configuration status shown by the app. Do not include passwords or API keys.</p></div>
      </div></main>
      <SiteFooter />
    </div>
  );
}
