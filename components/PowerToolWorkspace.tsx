"use client";

import { useState } from "react";
import { Check, Copy, Sparkles, Trash2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ErrorMessage } from "@/components/ErrorMessage";
import { WorkspaceShell } from "@/components/WorkspaceShell";

type PowerToolId = "translator" | "resume-builder" | "quiz-maker" | "caption-generator" | "code-helper";
type PowerField = { id: string; label: string; placeholder?: string; type?: "textarea" | "select"; options?: string[]; defaultValue?: string; required?: boolean; maxLength?: number };

const definitions: Record<PowerToolId, { title: string; description: string; fields: PowerField[] }> = {
  translator: {
    title: "AI Translator",
    description: "Translate text while preserving its meaning, tone, and formatting.",
    fields: [
      { id: "text", label: "Text to translate", type: "textarea", placeholder: "Paste the text you want translated…", required: true, maxLength: 10000 },
      { id: "targetLanguage", label: "Translate into", type: "select", options: ["English", "Spanish", "French", "German", "Arabic", "Urdu", "Japanese", "Korean", "Chinese", "Portuguese", "Hindi"], defaultValue: "English" },
      { id: "tone", label: "Tone", type: "select", options: ["Preserve original tone", "Formal", "Friendly", "Professional"], defaultValue: "Preserve original tone" },
    ],
  },
  "resume-builder": {
    title: "Resume Builder",
    description: "Turn your real experience and skills into a clear, ATS-friendly resume draft.",
    fields: [
      { id: "targetRole", label: "Target role", placeholder: "Role or job title", required: true },
      { id: "experience", label: "Experience and achievements", type: "textarea", placeholder: "Roles, responsibilities, measurable outcomes…", required: true, maxLength: 7000 },
      { id: "skills", label: "Skills", type: "textarea", placeholder: "Technical and transferable skills", maxLength: 3000 },
      { id: "education", label: "Education and certifications", type: "textarea", placeholder: "Degrees, institutions, certifications", maxLength: 3000 },
    ],
  },
  "quiz-maker": {
    title: "AI Quiz Maker",
    description: "Generate practice questions from a topic or source material.",
    fields: [
      { id: "material", label: "Topic or study material", type: "textarea", placeholder: "Add a topic or paste your notes…", required: true, maxLength: 10000 },
      { id: "questionCount", label: "Number of questions", type: "select", options: ["5", "10", "15"], defaultValue: "5" },
      { id: "difficulty", label: "Difficulty", type: "select", options: ["Beginner", "Intermediate", "Advanced"], defaultValue: "Intermediate" },
    ],
  },
  "caption-generator": {
    title: "Social Media Caption Generator",
    description: "Draft platform-aware captions from your topic, audience, and call to action.",
    fields: [
      { id: "topic", label: "Post topic or offer", type: "textarea", placeholder: "What is the post about?", required: true, maxLength: 5000 },
      { id: "platform", label: "Platform", type: "select", options: ["Instagram", "LinkedIn", "TikTok", "X", "Facebook"], defaultValue: "Instagram" },
      { id: "tone", label: "Tone", type: "select", options: ["Friendly", "Professional", "Playful", "Informative"], defaultValue: "Friendly" },
      { id: "callToAction", label: "Call to action (optional)", placeholder: "For example: Read more or Sign up" },
    ],
  },
  "code-helper": {
    title: "Code Helper",
    description: "Generate, explain, or debug code as text. Code is never run by this tool.",
    fields: [
      { id: "task", label: "What do you need?", type: "select", options: ["Generate code", "Explain code", "Debug code", "Review code"], defaultValue: "Generate code" },
      { id: "language", label: "Language or framework", placeholder: "TypeScript, Python, React, SQL…", required: true },
      { id: "details", label: "Requirements, code, or error", type: "textarea", placeholder: "Describe the task or paste relevant code and errors…", required: true, maxLength: 10000 },
    ],
  },
};

export function PowerToolWorkspace({ tool }: Readonly<{ tool: PowerToolId }>) {
  const definition = definitions[tool];
  const { user } = useAuth();
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(definition.fields.map((field) => [field.id, field.defaultValue || ""])));
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const canGenerate = definition.fields.filter((field) => field.required).every((field) => Boolean(values[field.id]?.trim()));

  async function generate() {
    if (!user || !canGenerate || busy) return;
    setBusy(true);
    setError("");
    setResult("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/tools/generate", {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ tool, inputs: values }),
      });
      const payload = await response.json() as { result?: string; error?: string };
      if (!response.ok) throw new Error(payload.error || "The AI request could not be completed.");
      if (!payload.result) throw new Error("The AI provider returned no result.");
      setResult(payload.result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The AI request could not be completed.");
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Clipboard access was blocked by the browser.");
    }
  }

  function clear() {
    setValues(Object.fromEntries(definition.fields.map((field) => [field.id, field.defaultValue || ""])));
    setResult("");
    setError("");
    setCopied(false);
  }

  return (
    <WorkspaceShell>
      <div className="workspace-top"><div><h1>{definition.title}</h1><p>{definition.description}</p></div></div>
      <div className="specialty-layout">
        <section className="workspace-card specialty-form">
          {definition.fields.map((field) => (
            <label className="form-field" key={field.id}>
              {field.label}
              {field.type === "select" ? (
                <select className="select" value={values[field.id]} onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}>
                  {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : field.type === "textarea" ? (
                <textarea className="textarea specialty-textarea" maxLength={field.maxLength || 5000} value={values[field.id]} onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))} placeholder={field.placeholder} required={field.required} />
              ) : (
                <input className="input" maxLength={field.maxLength || 1000} value={values[field.id]} onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))} placeholder={field.placeholder} required={field.required} />
              )}
            </label>
          ))}
          {error && <ErrorMessage message={error} />}
          <div className="writing-actions">
            <button className="button button-secondary" type="button" onClick={clear} disabled={busy}><Trash2 size={14} />Clear</button>
            <button className="button button-primary" type="button" disabled={busy || !canGenerate} onClick={() => void generate()}>{busy ? <span className="spinner" /> : <Sparkles size={14} />}{busy ? "Generating…" : "Generate"}</button>
          </div>
        </section>
        <section className="workspace-card specialty-result">
          <div className="result-header"><h2 className="section-title">Result</h2>{result && <button className="button button-quiet" type="button" onClick={() => void copy()}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy"}</button>}</div>
          <div className="result-box" aria-live="polite">{busy ? <div className="empty-state"><span className="spinner" /></div> : result || <div className="empty-state"><strong>Your result will appear here</strong>Complete the fields and generate a draft.</div>}</div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
