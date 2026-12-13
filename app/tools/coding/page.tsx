import type { Metadata } from "next";
import { SpecialtyWorkspace } from "@/components/SpecialtyWorkspace";

export const metadata: Metadata = { title: "AI Code Helper | AI PowerHub", description: "Generate, explain and debug code as text with AI PowerHub.", alternates: { canonical: "/tools/coding" } };
export default function CodingPage() { return <SpecialtyWorkspace category="coding" />; }