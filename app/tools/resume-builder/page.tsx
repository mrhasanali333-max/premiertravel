import type { Metadata } from "next";
import { PowerToolWorkspace } from "@/components/PowerToolWorkspace";

export const metadata: Metadata = { title: "Resume Builder", description: "Build an accurate, ATS-friendly resume draft with AI PowerHub.", robots: { index: false, follow: false } };

export default function ResumeBuilderPage() {
  return <PowerToolWorkspace tool="resume-builder" />;
}
