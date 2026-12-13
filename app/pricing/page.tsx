import type { Metadata } from "next";
import { PricingWorkspace } from "@/components/PricingWorkspace";

export const metadata: Metadata = { title: "Pricing | AI PowerHub", description: "Compare Free and Pro daily usage limits for the AI PowerHub workspace.", alternates: { canonical: "/pricing" } };
export default function PricingPage() { return <PricingWorkspace />; }