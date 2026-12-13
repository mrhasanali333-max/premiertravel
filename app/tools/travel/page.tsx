import type { Metadata } from "next";
import { SpecialtyWorkspace } from "@/components/SpecialtyWorkspace";

export const metadata: Metadata = { title: "AI Travel Planner | AI PowerHub", description: "Plan itineraries, trip budgets and packing lists with AI PowerHub.", alternates: { canonical: "/tools/travel" } };
export default function TravelPage() { return <SpecialtyWorkspace category="travel" />; }