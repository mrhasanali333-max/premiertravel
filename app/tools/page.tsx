import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ToolGrid } from "@/components/ToolGrid";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Explore AI Tools | AI PowerHub", description: "Search AI chat, writing, study, documents, image, voice, business and coding tools in AI PowerHub.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return <div className="site-shell"><Navbar /><main className="section"><div className="section-inner"><div className="section-heading"><div><div className="eyebrow">AI PowerHub toolkit</div><h1 style={{ margin: 0, fontSize: 32, letterSpacing: "-.05em" }}>AI tools for the work in front of you</h1></div><p>Search by task, browse a category, and favorite tools in your account.</p></div><Suspense fallback={<div className="workspace-card empty-state">Loading tools…</div>}><ToolGrid /></Suspense></div></main><SiteFooter /></div>;
}