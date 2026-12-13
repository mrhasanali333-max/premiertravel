"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { plans } from "@/lib/plans";

const comparisons = [
  ["AI Chat", "30 requests / day", "1,000 requests / day", "5,000 requests / day"],
  ["AI Writing", "15 requests / day", "500 requests / day", "2,500 requests / day"],
  ["PDF processing", "10 actions / day", "250 actions / day", "1,000 actions / day"],
  ["Image generation", "3 generations / day", "100 generations / day", "500 generations / day"],
  ["Voice tools", "10 requests / day", "300 requests / day", "1,500 requests / day"],
  ["AI Coding", "Included", "Included", "Included"],
  ["Business tools", "Included", "Included", "Included"],
  ["AI Agents", "3 runs / day", "100 runs / day", "500 runs / day"],
];

export function PricingWorkspace() {
  return <div className="site-shell"><Navbar /><main className="section"><div className="section-inner pricing-page"><div className="pricing-heading"><div className="eyebrow">Plans for focused work</div><h1>One workspace.<br /><span>Room to grow.</span></h1><p>Compare Free, Pro, and Business usage allowances. Paid subscriptions are not configured and cannot be purchased.</p></div>
    <div className="plan-grid">{([plans.free, plans.pro, plans.business]).map((plan) => <article className={`plan-card ${plan.id !== "free" ? "pro" : ""}`} key={plan.id}><div className="plan-card-head"><span className="plan-badge">{plan.id !== "free" ? <Sparkles size={13} /> : null}{plan.name}</span><h2>{plan.id === "free" ? "A useful start" : plan.id === "pro" ? "More room to grow" : "For business workflows"}</h2><p>{plan.id === "free" ? "Core tools with standard access." : plan.id === "pro" ? "Higher daily usage allowances." : "The highest configured usage allowances for business-oriented work."}</p></div><div className="plan-limits"><div><span>Chat</span><strong>{plan.limits.chat} / day</strong></div><div><span>Writing</span><strong>{plan.limits.writing} / day</strong></div><div><span>Study</span><strong>{plan.limits.study} / day</strong></div><div><span>Image generations</span><strong>{plan.limits.image} / day</strong></div><div><span>Voice requests</span><strong>{plan.limits.voice} / day</strong></div><div><span>File actions</span><strong>{plan.limits.files} / day</strong></div><div><span>Agent runs</span><strong>{plan.limits.agents} / day</strong></div></div>{plan.id === "free" ? <Link className="button button-secondary button-full" href="/signup">Create a free account</Link> : <button className="button button-secondary button-full" type="button" disabled>Paid plan activation is not available</button>}</article>)}</div>
    <section className="workspace-card comparison-panel"><h2>Compare workspace access</h2><div className="comparison-table"><div className="comparison-row heading"><span>Feature</span><span>{plans.free.name}</span><span>{plans.pro.name}</span><span>{plans.business.name}</span></div>{comparisons.map(([label, free, pro, business]) => <div className="comparison-row" key={label}><span>{label}</span><span><Check size={14} />{free}</span><span><Check size={14} />{pro}</span><span><Check size={14} />{business}</span></div>)}</div></section>
    </div></main><SiteFooter /></div>;
}