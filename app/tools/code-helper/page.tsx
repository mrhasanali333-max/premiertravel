import type { Metadata } from "next";
import { PowerToolWorkspace } from "@/components/PowerToolWorkspace";

export const metadata: Metadata = { title: "Code Helper", description: "Generate, explain, and debug code as text with AI PowerHub.", robots: { index: false, follow: false } };

export default function CodeHelperPage() {
  return <PowerToolWorkspace tool="code-helper" />;
}
