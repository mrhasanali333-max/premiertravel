import type { Metadata } from "next";
import { PowerToolWorkspace } from "@/components/PowerToolWorkspace";

export const metadata: Metadata = { title: "Social Caption Generator", description: "Generate platform-aware social media captions with AI PowerHub.", robots: { index: false, follow: false } };

export default function CaptionGeneratorPage() {
  return <PowerToolWorkspace tool="caption-generator" />;
}
