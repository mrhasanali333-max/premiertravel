import { BookOpen, BriefcaseBusiness, Code2, FileText, Files, Image, Languages, MessageSquareText, Mic2, PenLine, Share2, UserRound, ClipboardCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PlanId } from "@/lib/plans";

export type ToolStatus = "active" | "coming-soon";
export type ToolCategory = "Chat" | "Writing" | "Files" | "Image" | "Voice" | "Business" | "Coding" | "Study" | "Social";
export type AITool = {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  route: string;
  icon: LucideIcon;
  requiredPlan: PlanId;
  usageCategory: "chat" | "writing" | "study" | "image" | "voice" | "files" | "agents";
  status: ToolStatus;
  provider: "text" | "image" | "voice" | "firebase" | "none";
  inputSchema: string[];
  outputSchema: string[];
};

export const tools: AITool[] = [
  { id: "chat", name: "AI Chat", description: "Ask questions, explore ideas and continue saved conversations.", category: "Chat", route: "/chat", icon: MessageSquareText, requiredPlan: "free", usageCategory: "chat", status: "active", provider: "text", inputSchema: ["message"], outputSchema: ["response"] },
  { id: "writing", name: "AI Writer", description: "Draft, rewrite and refine useful content.", category: "Writing", route: "/tools/writing", icon: PenLine, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["input", "tone", "length", "language"], outputSchema: ["result"] },
  { id: "files", name: "PDF Summarizer", description: "Upload and summarize your private documents.", category: "Files", route: "/tools/pdf", icon: Files, requiredPlan: "free", usageCategory: "files", status: "active", provider: "firebase", inputSchema: ["file", "action"], outputSchema: ["document", "analysis"] },
  { id: "translator", name: "AI Translator", description: "Translate text while preserving its meaning and tone.", category: "Writing", route: "/tools/translator", icon: Languages, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["text", "targetLanguage", "tone"], outputSchema: ["translation"] },
  { id: "resume-builder", name: "Resume Builder", description: "Create an ATS-friendly resume draft from your real experience.", category: "Writing", route: "/tools/resume-builder", icon: UserRound, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["targetRole", "experience", "skills", "education"], outputSchema: ["resume"] },
  { id: "quiz-maker", name: "AI Quiz Maker", description: "Make practice quizzes from a topic or study notes.", category: "Study", route: "/tools/quiz-maker", icon: ClipboardCheck, requiredPlan: "free", usageCategory: "study", status: "active", provider: "text", inputSchema: ["material", "questionCount", "difficulty"], outputSchema: ["quiz", "answerKey"] },
  { id: "caption-generator", name: "Social Caption Generator", description: "Write platform-aware captions from your brief.", category: "Social", route: "/tools/caption-generator", icon: Share2, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["topic", "platform", "tone", "callToAction"], outputSchema: ["captions"] },
  { id: "study", name: "AI Study", description: "Explain topics, summarize notes and generate practice.", category: "Study", route: "/tools/study", icon: BookOpen, requiredPlan: "free", usageCategory: "study", status: "active", provider: "text", inputSchema: ["topic", "tool", "difficulty"], outputSchema: ["explanation", "practice"] },
  { id: "image", name: "AI Image", description: "Generate images and describe or edit an upload.", category: "Image", route: "/tools/image", icon: Image, requiredPlan: "free", usageCategory: "image", status: "active", provider: "image", inputSchema: ["prompt", "style", "ratio", "quality", "count"], outputSchema: ["images"] },
  { id: "voice", name: "AI Voice", description: "Transcribe audio or turn text into speech.", category: "Voice", route: "/tools/voice", icon: Mic2, requiredPlan: "free", usageCategory: "voice", status: "active", provider: "voice", inputSchema: ["audio", "text", "voice", "language"], outputSchema: ["transcript", "audio"] },
  { id: "business", name: "AI Business", description: "Develop business ideas, campaigns and product copy.", category: "Business", route: "/tools/business", icon: BriefcaseBusiness, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["task", "business", "audience", "budget"], outputSchema: ["plan", "copy", "nextSteps"] },
  { id: "coding", name: "Code Helper", description: "Generate, explain, or debug code as text without executing it.", category: "Coding", route: "/tools/code-helper", icon: Code2, requiredPlan: "free", usageCategory: "writing", status: "active", provider: "text", inputSchema: ["task", "language", "code", "error"], outputSchema: ["result", "explanation"] },
  { id: "agents", name: "AI Agents", description: "Run controlled, multi-step content and study workflows.", category: "Writing", route: "/agents", icon: FileText, requiredPlan: "free", usageCategory: "agents", status: "active", provider: "text", inputSchema: ["agentId", "input"], outputSchema: ["tasks", "results"] },
];

export function findTool(id: string) {
  return tools.find((tool) => tool.id === id);
}