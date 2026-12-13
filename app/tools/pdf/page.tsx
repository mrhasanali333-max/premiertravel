import type { Metadata } from "next";
import { FilesWorkspace } from "@/components/FilesWorkspace";

export const metadata: Metadata = { title: "AI PDF Workspace", description: "Analyze private PDFs and documents in AI PowerHub.", robots: { index: false, follow: false } };
export default function PdfToolPage() { return <FilesWorkspace />; }