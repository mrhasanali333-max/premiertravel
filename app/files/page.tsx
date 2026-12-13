import type { Metadata } from "next";
import { FilesWorkspace } from "@/components/FilesWorkspace";

export const metadata: Metadata = { title: "Private File Workspace", description: "Manage and analyze your private files in AI PowerHub.", robots: { index: false, follow: false } };
export default function FilesPage() { return <FilesWorkspace />; }