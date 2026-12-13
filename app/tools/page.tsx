import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata: Metadata = { title: "All AI Tools", description: "Search and filter AI PowerHub tools for writing, study, files, coding, business, and creativity.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return <div className="site-shell"><Navbar /><main className="section"><div className="section-inner"><div className="section-heading"><div><div className="eyebrow">AI PowerHub catalog</div><h1 style={{ margin: 0, fontSize: 32, letterSpacing: "-.05em" }}>AI tools for your next task</h1></div><p>Search by task, browse a category, and favorite tools in your account.</p></div><ToolGrid /></div></main><SiteFooter /></div>;
}