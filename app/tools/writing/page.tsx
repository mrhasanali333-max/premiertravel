import { WritingWorkspace } from "@/components/WritingWorkspace";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Writer | AI PowerHub", description: "Draft, rewrite and refine content with AI PowerHub writing tools.", alternates: { canonical: "/tools/writing" } };
export default function WritingPage() { return <WritingWorkspace />; }