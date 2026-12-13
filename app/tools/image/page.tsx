import type { Metadata } from "next";
import { Suspense } from "react";
import { ImageWorkspace } from "@/components/ImageWorkspace";
import { Loading } from "@/components/Loading";

export const metadata: Metadata = { title: "AI Image Tools | AI PowerHub", description: "Generate or process images when a supported image provider is configured.", alternates: { canonical: "/tools/image" } };
export default async function ImagePage({ searchParams }: { searchParams: Promise<{ historyId?: string }> }) {
	const { historyId } = await searchParams;
	return <Suspense fallback={<Loading label="Opening image workspace" />}><ImageWorkspace historyId={historyId} /></Suspense>;
}