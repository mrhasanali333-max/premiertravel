import type { Metadata } from "next";
import { PowerToolWorkspace } from "@/components/PowerToolWorkspace";

export const metadata: Metadata = { title: "AI Translator", description: "Translate text with AI PowerHub while preserving meaning and tone.", robots: { index: false, follow: false } };

export default function TranslatorPage() {
  return <PowerToolWorkspace tool="translator" />;
}
