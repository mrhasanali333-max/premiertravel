import type { Metadata } from "next";
import { PricingWorkspace } from "@/components/PricingWorkspace";

export const metadata: Metadata = { title: "Pricing", description: "Compare Free, Pro, and Business usage allowances for AI PowerHub. No subscriptions or payments are active.", alternates: { canonical: "/pricing" } };
export default function PricingPage() { return <PricingWorkspace />; }