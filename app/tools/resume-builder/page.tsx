import type { Metadata } from "next";
import { WritingWorkspace } from "@/components/WritingWorkspace";

export const metadata: Metadata = {
  title: "Resume Builder | AI PowerHub",
  description: "Prepare a structured professional resume draft from education, experience and skills.",
  alternates: { canonical: "/tools/resume-builder" },
};

export default function ResumeBuilderPage() {
  return <WritingWorkspace initialTool="cv" />;
}
