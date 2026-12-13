import { ArrowRight, BookOpen, BriefcaseBusiness, Check, Code2, FileText, Files, GraduationCap, Languages, LockKeyhole, MessageSquareText, PenLine, Search, Sparkles, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { PromptLauncher } from "@/components/PromptLauncher";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI PowerHub | Unlock the Power of AI",
  description: "AI PowerHub is an all-in-one platform for AI chat, writing, translation, documents, study, coding and productivity.",
  alternates: { canonical: "/" },
};

const popularTools: { title: string; description: string; category: string; href: string; icon: LucideIcon }[] = [
  { title: "AI Chat", description: "Ask questions, explore ideas and continue focused conversations.", category: "AI Assistant", href: "/chat", icon: MessageSquareText },
  { title: "AI Writer", description: "Draft, rewrite and improve articles, emails and essays.", category: "Writing", href: "/tools/writing", icon: PenLine },
  { title: "PDF Summarizer", description: "Upload documents and analyze their key content.", category: "Documents", href: "/tools/pdf", icon: Files },
  { title: "AI Translator", description: "Translate text while choosing clear source and target languages.", category: "Writing", href: "/tools/writing", icon: Languages },
  { title: "Resume Builder", description: "Organize experience and prepare a polished professional profile.", category: "Business", href: "/tools/business", icon: FileText },
  { title: "AI Quiz Maker", description: "Create practice questions and test understanding of a topic.", category: "Education", href: "/tools/study", icon: GraduationCap },
];

const categories = [
  ["AI Assistant", MessageSquareText],
  ["Writing", PenLine],
  ["Education", BookOpen],
  ["Documents", Files],
  ["Business", BriefcaseBusiness],
  ["Image", Sparkles],
  ["Voice", Zap],
  ["Coding", Code2],
  ["Productivity", Check],
] as const;

const benefits = [
  { title: "Easy to use", copy: "Choose a tool and start from a clear, focused workspace.", icon: Zap },
  { title: "Multiple AI tools", copy: "Move between writing, study, documents, coding and more.", icon: Sparkles },
  { title: "Secure architecture", copy: "Protected API routes and account-based private data access.", icon: LockKeyhole },
  { title: "Mobile-friendly", copy: "Responsive layouts keep tools usable across screen sizes.", icon: Search },
  { title: "Fast workflows", copy: "Keep prompts, results and recent work in one place.", icon: ArrowRight },
  { title: "Free tools available", copy: "Start with the free plan and available workspace tools.", icon: Check },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <section className="home-hero">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-content reveal">
            <div className="eyebrow hero-eyebrow"><Sparkles size={14} /> AI PowerHub</div>
            <h1 className="hero-title">Unlock the Power<br />of <span>AI.</span></h1>
            <p className="hero-subtitle">Your all-in-one destination for smarter work, creative ideas, learning and productivity.</p>
            <PromptLauncher />
            <div className="hero-actions">
              <Link className="button button-primary" href="/tools">Explore Tools <ArrowRight size={16} /></Link>
              <Link className="button button-secondary" href="/chat"><MessageSquareText size={16} /> Try AI Chat</Link>
            </div>
            <div className="popular-row"><span>Popular:</span>{popularTools.slice(0, 4).map((tool) => <Link className="popular-pill" href={tool.href} key={tool.title}><tool.icon size={14} />{tool.title}</Link>)}</div>
          </div>
        </section>

        <section className="section popular-tools-section" id="tools">
          <div className="section-inner">
            <div className="section-heading"><div><div className="eyebrow">Popular AI tools</div><h2>Start with a powerful tool</h2></div><Link className="text-link" href="/tools">View all tools <ArrowRight size={15} /></Link></div>
            <div className="popular-tool-grid">{popularTools.map((tool) => {
              const Icon = tool.icon;
              return <article className="premium-tool-card" key={tool.title}><div className="premium-tool-top"><span className="tool-icon"><Icon size={19} /></span><span className="tool-category">{tool.category}</span></div><h3>{tool.title}</h3><p>{tool.description}</p><Link className="card-link" href={tool.href}>Open tool <ArrowRight size={14} /></Link></article>;
            })}</div>
          </div>
        </section>

        <section className="section category-section" id="categories">
          <div className="section-inner">
            <div className="section-heading compact-heading"><div><div className="eyebrow">Explore by category</div><h2>Every kind of AI work</h2></div><p>Find a focused workspace by what you want to accomplish.</p></div>
            <div className="category-grid">{categories.map(([title, Icon]) => <Link className="category-card" href="/tools" key={title}><span className="tool-icon"><Icon size={18} /></span><strong>{title}</strong><ArrowRight size={15} /></Link>)}</div>
          </div>
        </section>

        <section className="section how-section">
          <div className="section-inner">
            <div className="section-heading centered-heading"><div><div className="eyebrow">How it works</div><h2>From idea to result in three steps</h2></div></div>
            <div className="steps-grid">
              {[["1", "Choose your AI tool", "Select the workspace that matches your task."], ["2", "Enter your instructions", "Add context, preferences and the detail you need."], ["3", "Get your result", "Review, copy or continue improving the response."]].map(([number, title, copy]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section benefits-section">
          <div className="section-inner">
            <div className="section-heading compact-heading"><div><div className="eyebrow">Why AI PowerHub</div><h2>A simpler AI workspace</h2></div><p>Useful tools, clear workflows and account-level organization.</p></div>
            <div className="benefit-grid">{benefits.map(({ title, copy, icon: Icon }) => <article className="benefit-card" key={title}><span className="tool-icon"><Icon size={17} /></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner pricing-preview">
            <div><div className="eyebrow">Simple pricing</div><h2>Start free. Upgrade only when you need it.</h2><p>Compare plan limits and keep paid checkout disabled until a payment provider is configured.</p></div>
            <Link className="button button-primary" href="/pricing">View plans <ArrowRight size={15} /></Link>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-inner faq-layout"><div><div className="eyebrow">FAQ</div><h2>Answers before you begin</h2></div><div className="faq-list">
            {[
              ["Do I need an account?", "An account gives you private history, saved work and account-based tool access."],
              ["Are all providers available?", "Some tools require server configuration. The app shows setup information instead of fabricating results."],
              ["Can I use AI PowerHub on mobile?", "Yes. The navigation and workspaces are designed to reflow for phones and tablets."],
              ["Is the Pro plan being charged?", "No. Paid checkout remains disabled until a real payment provider is approved and configured."],
            ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}