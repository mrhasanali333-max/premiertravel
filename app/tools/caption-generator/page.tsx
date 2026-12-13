import type { Metadata } from "next";
import { WritingWorkspace } from "@/components/WritingWorkspace";

export const metadata: Metadata = {
  title: "Social Media Caption Generator | AI PowerHub",
  description: "Create platform-ready captions and hashtag ideas for social media.",
  alternates: { canonical: "/tools/caption-generator" },
};

export default function CaptionGeneratorPage() {
  return <WritingWorkspace initialTool="social-caption" />;
}
