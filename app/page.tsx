import {
  ArrowRight, Bot, BriefcaseBusiness, Check, Code2, Cpu, FileText, Files,
  GraduationCap, Languages, LockKeyhole, Mail, MessageSquareText, PenLine,
  ShieldCheck, Sparkles, Users, Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeSearch } from "@/components/HomeSearch";
import { HomeEffects } from "@/components/HomeEffects";
import { HomeNewsletter } from "@/components/HomeNewsletter";

export const metadata: Metadata = {
  title: "AI PowerHub | Unlock the Power of AI",
  description: "AI PowerHub is an all-in-one platform for AI chat, writing, translation, PDF, study, coding and productivity tools.",
  alternates: { canonical: "/" },
};

const popularTools: { title: string; description: string; category: string; href: string; icon: LucideIcon }[] = [
  { title: "AI Chat", description: "Ask questions, explore ideas and keep important conversations in one place.", category: "AI Assistant", href: "/chat", icon: MessageSquareText },
  { title: "AI Writer", description: "Create, rewrite and refine articles, emails and essays in any tone.", category: "Writing", href: "/tools/writing", icon: PenLine },
  { title: "PDF Summarizer", description: "Upload documents and quickly work through their key content.", category: "Documents", href: "/tools/pdf", icon: Files },
  { title: "AI Translator", description: "Translate text into supported languages with tone control.", category: "Writing", href: "/tools/translator", icon: Languages },
  { title: "Resume Builder", description: "Shape your experience into a clear, professional resume draft.", category: "Business", href: "/tools/resume-builder", icon: FileText },
  { title: "AI Quiz Maker", description: "Generate focused practice questions and explanations.", category: "Education", href: "/tools/quiz-maker", icon: GraduationCap },
];

const benefits = [
  { title: "Multiple AI Tools in One Place", copy: "Move between writing, study, documents, coding and business tasks.", icon: Sparkles },
  { title: "Easy to Use", copy: "Clear inputs and focused workspaces keep every task approachable.", icon: Zap },
  { title: "Secure and Private", copy: "Private work uses account authentication and owner-scoped data access.", icon: ShieldCheck },
  { title: "Mobile Friendly", copy: "The complete experience adapts to phones, tablets and desktops.", icon: Cpu },
  { title: "Fast Workflows", copy: "Generate, copy, save and refine results without unnecessary steps.", icon: LockKeyhole },
  { title: "Built for Real Users", copy: "Helpful for students, creators, professionals and growing businesses.", icon: Users },
];

const plans = [
  { name: "FREE", price: "$0", period: "/month", copy: "Explore essential AI tools.", features: ["Core AI tools", "Daily usage limits", "Conversation history", "Free account"], featured: false },
  { name: "PRO", price: "$9.99", period: "/month", copy: "More capacity for frequent work.", features: ["Higher daily limits", "Priority tool access", "Saved results", "All core tools"], featured: true },
  { name: "BUSINESS", price: "$29.99", period: "/month", copy: "More room for teams and workflows.", features: ["Expanded usage limits", "Team-ready workflows", "More saved work", "Advanced tool access"], featured: false },
];

export default function HomePage() {
  return (
    <div className="site-shell homepage">
      <Navbar />
      <main>
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <div className="hero-badge"><Sparkles size={14} /> Next-Gen AI Tools Platform</div>
              <h1>Unlock the Power<br />of <span>AI.</span></h1>
              <p>Your all-in-one destination for smarter work, creative ideas, learning and productivity.</p>
              <HomeSearch />
              <div className="hero-actions">
                <Link className="home-button home-button-primary" href="/tools">Explore AI Tools <ArrowRight size={17} /></Link>
                <Link className="home-button home-button-glass" href="/chat"><MessageSquareText size={17} /> Try AI Chat</Link>
              </div>
            </div>

            <div className="hero-visual reveal" aria-label="Futuristic AI workspace illustration">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="robot-card">
                <div className="robot-glow" />
                <div className="robot-head">
                  <div className="robot-ear left" />
                  <div className="robot-face"><span /><span /></div>
                  <div className="robot-ear right" />
                </div>
                <div className="robot-neck" />
                <div className="robot-body">
                  <div className="robot-core"><Cpu size={24} /></div>
                  <div className="robot-lines"><span /><span /><span /></div>
                </div>
              </div>
              <div className="float-tool float-writing"><PenLine size={20} /><span>Writing</span></div>
              <div className="float-tool float-pdf"><Files size={20} /><span>PDF</span></div>
              <div className="float-tool float-code"><Code2 size={20} /><span>Code</span></div>
              <div className="float-tool float-language"><Languages size={20} /><span>Translate</span></div>
              <div className="interface-panel">
                <div className="interface-head"><span /><span /><span /></div>
                <div className="interface-bars"><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="home-section tools-section" id="tools">
          <div className="home-section-inner">
            <div className="home-section-heading reveal">
              <div>
                <span className="section-kicker">Explore the toolkit</span>
                <h2>Most Popular AI Tools</h2>
              </div>
              <p>Everything you need to work smarter.</p>
            </div>
            <div className="popular-grid">
              {popularTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <article className="premium-tool-card reveal" key={tool.title}>
                    <div className="premium-tool-icon"><Icon size={23} /></div>
                    <span className="premium-tool-category">{tool.category}</span>
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                    <Link className="premium-tool-link" href={tool.href}>Open Tool <ArrowRight size={15} /></Link>
                  </article>
                );
              })}
            </div>
            <div className="section-action"><Link className="home-button home-button-secondary" href="/tools">View All Tools <ArrowRight size={16} /></Link></div>
          </div>
        </section>

        <section className="home-section category-section" id="categories">
          <div className="home-section-inner">
            <div className="home-section-heading reveal">
              <div><span className="section-kicker">Browse by need</span><h2>AI Tools for Every Task</h2></div>
              <Link className="section-text-link" href="/tools">Explore categories <ArrowRight size={15} /></Link>
            </div>
            <div className="category-grid">
              {[
                ["AI Assistant", MessageSquareText, "/chat"],
                ["Writing", PenLine, "/tools/writing"],
                ["Education", GraduationCap, "/tools/study"],
                ["Documents", Files, "/tools/pdf"],
                ["Business", BriefcaseBusiness, "/tools/business"],
                ["Coding", Code2, "/tools/coding"],
              ].map(([label, Icon, href]) => {
                const CategoryIcon = Icon as LucideIcon;
                return <Link className="category-card reveal" href={href as string} key={label as string}><span><CategoryIcon size={20} /></span><strong>{label as string}</strong><ArrowRight size={15} /></Link>;
              })}
            </div>
          </div>
        </section>

        <section className="home-section steps-section">
          <div className="home-section-inner">
            <div className="steps-heading reveal">
              <span className="section-kicker light">Simple workflow</span>
              <h2>Get Started in 3 Simple Steps</h2>
            </div>
            <div className="steps-grid">
              {[
                { number: "01", title: "Choose a Tool", copy: "Select the AI tool that matches your task.", icon: Sparkles },
                { number: "02", title: "Enter Your Input", copy: "Add your prompt, text or supporting details.", icon: PenLine },
                { number: "03", title: "Get Your Result", copy: "Review, copy or save the generated result.", icon: Check },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div className="step-wrap reveal" key={step.number}>
                    <article className="step-card">
                      <span className="step-number">{step.number}</span>
                      <div className="step-icon"><Icon size={25} /></div>
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                    </article>
                    {index < 2 && <ArrowRight className="step-arrow" size={24} />}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-section benefits-section">
          <div className="home-section-inner benefits-layout">
            <div className="benefits-copy reveal">
              <span className="section-kicker">Why choose AI PowerHub</span>
              <h2>Built for Everyone</h2>
              <p className="benefits-intro">From quick ideas to complete workflows, AI PowerHub keeps useful tools together in one focused workspace.</p>
              <div className="benefits-grid">
                {benefits.map(({ title, copy, icon: Icon }) => (
                  <article className="benefit-item" key={title}>
                    <span><Icon size={18} /></span>
                    <div><h3>{title}</h3><p>{copy}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="processor-visual reveal" aria-label="AI processor illustration">
              <div className="processor-grid" />
              <div className="processor-ring ring-a" />
              <div className="processor-ring ring-b" />
              <div className="processor-chip">
                <div className="chip-pins"><i /><i /><i /><i /><i /><i /></div>
                <Cpu size={58} />
                <strong>AI</strong>
              </div>
              <div className="processor-node node-a"><Bot size={20} /></div>
              <div className="processor-node node-b"><Languages size={20} /></div>
              <div className="processor-node node-c"><FileText size={20} /></div>
            </div>
          </div>
        </section>

        <section className="home-section pricing-section" id="pricing">
          <div className="home-section-inner">
            <div className="pricing-heading reveal">
              <span className="section-kicker">Flexible plans</span>
              <h2>Simple & Transparent Pricing</h2>
              <p>Plan prices below are design placeholders and are not live offers.</p>
            </div>
            <div className="pricing-grid">
              {plans.map((plan) => (
                <article className={`pricing-card reveal ${plan.featured ? "featured" : ""}`} key={plan.name}>
                  {plan.featured && <span className="popular-badge">Most Popular</span>}
                  <h3>{plan.name}</h3>
                  <div className="price"><strong>{plan.price}</strong><span>{plan.period}</span></div>
                  <p>{plan.copy}</p>
                  <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
                  <Link className={plan.featured ? "home-button home-button-primary" : "home-button home-button-secondary"} href="/pricing">View Plan <ArrowRight size={15} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="newsletter-section" aria-labelledby="newsletter-title">
          <div className="newsletter-inner reveal">
            <div className="newsletter-icon"><Mail size={24} /></div>
            <div>
              <h2 id="newsletter-title">Stay Updated with AI PowerHub</h2>
              <p>Get the latest AI tools, updates and tips delivered to your inbox.</p>
            </div>
            <HomeNewsletter />
          </div>
        </section>
      </main>
      <SiteFooter />
      <HomeEffects />
    </div>
  );
}

