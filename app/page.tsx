import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Check, Code2, FileText, Files, Languages, MessageSquareText, PenLine, ShieldCheck, Sparkles, WandSparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { PromptLauncher } from "@/components/PromptLauncher";
import { ToolCard } from "@/components/ToolCard";

export const metadata: Metadata = {
  title: "One Platform. All AI Tools.",
  description: "Discover powerful AI tools for writing, studying, productivity, business, and creativity — all in one place.",
  alternates: { canonical: "/" },
};

const featuredTools = [
  { title: "AI Chat", description: "Ask questions, explore ideas, and keep a useful conversation going.", href: "/chat", icon: MessageSquareText },
  { title: "AI Writer", description: "Draft, rewrite, and refine content for your next task.", href: "/tools/writing", icon: PenLine },
  { title: "PDF Summarizer", description: "Upload documents and create focused summaries.", href: "/tools/pdf", icon: Files },
  { title: "AI Translator", description: "Translate text while preserving its meaning and tone.", href: "/tools/translator", icon: Languages },
  { title: "Resume Builder", description: "Shape your real experience into a polished resume draft.", href: "/tools/resume-builder", icon: FileText },
  { title: "AI Quiz Maker", description: "Turn a topic or notes into a practice quiz.", href: "/tools/quiz-maker", icon: BookOpenCheck },
  { title: "Social Captions", description: "Create platform-aware captions from your brief.", href: "/tools/caption-generator", icon: WandSparkles },
  { title: "Code Helper", description: "Generate, explain, and debug code as text.", href: "/tools/code-helper", icon: Code2 },
];

const categories = [
  { title: "Writing & communication", text: "Draft, translate, and polish content.", icon: PenLine },
  { title: "Study & research", text: "Explain ideas and make practice material.", icon: BookOpenCheck },
  { title: "Productivity & files", text: "Work with documents and everyday tasks.", icon: Files },
  { title: "Business & creativity", text: "Develop practical plans and new ideas.", icon: BriefcaseBusiness },
];

const faqs = [
  ["What is AI PowerHub?", "AI PowerHub brings practical AI tools for writing, study, files, coding, and productivity into one workspace."],
  ["Do I need an account?", "You can explore public pages without an account. Sign in is required for private workspaces and AI generation."],
  ["Are AI tools available without configuration?", "AI generation requires the operator to configure a server-side provider key and explicitly enable external service requests. When setup is missing or disabled, the app explains what needs to be configured instead of showing a made-up answer."],
  ["Are paid plans or subscriptions active?", "No. Plan limits are shown for comparison, but payments and subscriptions are not enabled."],
  ["Are uploaded documents sent to an external service?", "Text extraction for PDFs and some document formats uses the extraction endpoint configured by the operator. Review the privacy page and configure only a service you trust before uploading private files."],
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AI PowerHub",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://YOUR-DOMAIN.com",
  description: "One platform for practical AI tools.",
};

export default function HomePage() {
  return (
    <div className="site-shell">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
      <main>
        <section className="home-hero">
          <div className="hero-content reveal">
            <div className="eyebrow"><Sparkles size={14} /> One platform. All AI tools.</div>
            <h1 className="hero-title">Everything You Need.<br /><span>Powered by AI.</span></h1>
            <p className="hero-subtitle">Discover powerful AI tools for writing, studying, productivity, business, and creativity — all in one place.</p>
            <PromptLauncher />
            <div className="hero-ctas">
              <Link className="button button-primary" href="/tools">Explore AI Tools <ArrowRight size={15} /></Link>
              <Link className="button button-secondary" href="/chat">Try AI Chat</Link>
            </div>
            <div className="popular-row"><span>Popular</span>{featuredTools.slice(0, 4).map((tool) => <Link className="popular-pill" href={tool.href} key={tool.href}>{tool.title}</Link>)}</div>
          </div>
        </section>

        <section className="section" id="tools">
          <div className="section-inner">
            <div className="section-heading"><div><div className="eyebrow">Featured tools</div><h2>One place for your next idea.</h2></div><p>Choose a focused tool and get a real result from the AI provider configured for this workspace.</p></div>
            <div className="tool-grid">{featuredTools.map((tool) => <ToolCard key={tool.href} {...tool} />)}</div>
            <div className="section-action"><Link className="button button-secondary" href="/tools">Browse all tools <ArrowRight size={14} /></Link></div>
          </div>
        </section>

        <section className="section feature-band" id="categories">
          <div className="section-inner">
            <div className="section-heading"><div><div className="eyebrow">Browse by category</div><h2>Find the right tool for the task.</h2></div><p>Search and filter the full catalog by category to find the workflow you need.</p></div>
            <div className="feature-grid category-grid">{categories.map(({ title, text, icon: Icon }) => <Link className="feature category-card" href="/tools" key={title}><span className="tool-icon"><Icon size={17} /></span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight size={15} /></Link>)}</div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner">
            <div className="section-heading"><div><div className="eyebrow">Why AI PowerHub</div><h2>Useful tools, with clarity built in.</h2></div></div>
            <div className="feature-grid">
              <article className="feature"><span className="tool-icon"><ShieldCheck size={17} /></span><div><h3>Account-scoped workspace</h3><p>Private records are associated with your account and protected by Firebase access rules.</p></div></article>
              <article className="feature"><span className="tool-icon"><Sparkles size={17} /></span><div><h3>Real provider responses</h3><p>Tools use the configured server-side AI provider. Missing setup is reported clearly.</p></div></article>
              <article className="feature"><span className="tool-icon"><Check size={17} /></span><div><h3>Transparent limits</h3><p>Daily usage limits are enforced on the server. No subscriptions or payments are active.</p></div></article>
            </div>
          </div>
        </section>

        <section className="section feature-band">
          <div className="section-inner">
            <div className="section-heading"><div><div className="eyebrow">How it works</div><h2>From question to useful draft in three steps.</h2></div></div>
            <div className="steps-grid">
              <article className="step-card"><span>01</span><h3>Choose a tool</h3><p>Browse by category or search the tool catalog.</p></article>
              <article className="step-card"><span>02</span><h3>Share your input</h3><p>Provide the context needed for a relevant result.</p></article>
              <article className="step-card"><span>03</span><h3>Review and refine</h3><p>Copy your result, clear it, or continue in your workspace.</p></article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner faq-section">
            <div className="section-heading"><div><div className="eyebrow">Frequently asked questions</div><h2>Before you get started.</h2></div></div>
            <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-inner"><div className="workspace-card home-cta"><div><h2>Ready to make something?</h2><p>Explore the tools and find a good place to start.</p></div><Link className="button button-primary" href="/tools">Explore AI Tools <ArrowRight size={15} /></Link></div></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
