import { StudyWorkspace } from "@/components/StudyWorkspace";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Study Tools | AI PowerHub", description: "Explain topics, summarize notes and create practice with AI PowerHub.", alternates: { canonical: "/tools/study" } };
export default function StudyPage() { return <StudyWorkspace />; }