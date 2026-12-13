import type { Metadata } from "next";
import { WritingWorkspace } from "@/components/WritingWorkspace";

export const metadata: Metadata = {
  title: "AI Translator | AI PowerHub",
  description: "Translate text and choose source or target language preferences.",
  alternates: { canonical: "/tools/translator" },
};

export default function TranslatorPage() {
  return <WritingWorkspace initialTool="translator" />;
}
