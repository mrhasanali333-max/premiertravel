import type { Metadata } from "next";
import { SpecialtyWorkspace } from "@/components/SpecialtyWorkspace";

export const metadata: Metadata = { title: "AI Business Tools | AI PowerHub", description: "Create business ideas, marketing plans, product descriptions and ad copy.", alternates: { canonical: "/tools/business" } };
export default function BusinessPage() { return <SpecialtyWorkspace category="business" />; }