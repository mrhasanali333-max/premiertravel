import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "About | AI PowerHub",
  description: "Learn about AI PowerHub and its approach to focused, account-based AI workspaces.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="section"><div className="section-inner legal-page">
        <div className="simple-hero"><div className="eyebrow">About AI PowerHub</div><h1>One Platform. All AI Tools.</h1><p>AI PowerHub brings chat, writing, study, document, image, voice, business and coding workflows into a responsive workspace.</p></div>
        <div className="workspace-card" style={{ padding: 24 }}><h2>Our approach</h2><p className="muted-text">The platform prioritizes clear tool selection, useful input controls, account privacy and honest setup states. Results are generated only when the configured provider is available; unavailable integrations are identified instead of simulated.</p></div>
      </div></main>
      <SiteFooter />
    </div>
  );
}
