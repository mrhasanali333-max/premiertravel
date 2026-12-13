import { WritingWorkspace } from "@/components/WritingWorkspace";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Writer", description: "Draft and refine useful content with AI PowerHub.", robots: { index: false, follow: false } };
export default function WritingPage() { return <WritingWorkspace />; }