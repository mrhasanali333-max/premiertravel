import { StudyWorkspace } from "@/components/StudyWorkspace";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Study Workspace", description: "Use private AI PowerHub study tools for explanations, notes and practice.", robots: { index: false, follow: false } };
export default function StudyPage() { return <StudyWorkspace />; }