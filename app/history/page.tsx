import type { Metadata } from "next";
import { HistoryWorkspace } from "@/components/HistoryWorkspace";

export const metadata: Metadata = { title: "Private History | AI PowerHub", description: "Review your private AI PowerHub workspace history.", robots: { index: false, follow: false } };
export default function HistoryPage() { return <HistoryWorkspace />; }