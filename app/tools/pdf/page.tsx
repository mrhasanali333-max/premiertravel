import type { Metadata } from "next";
import { FilesWorkspace } from "@/components/FilesWorkspace";

export const metadata: Metadata = { title: "PDF Summarizer | AI PowerHub", description: "Upload and analyze PDFs with the AI PowerHub document workspace.", alternates: { canonical: "/tools/pdf" } };
export default function PdfToolPage() { return <FilesWorkspace />; }