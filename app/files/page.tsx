import type { Metadata } from "next";
import { FilesWorkspace } from "@/components/FilesWorkspace";

export const metadata: Metadata = { title: "Private File Workspace | AI PowerHub", description: "Manage and analyze your private files in AI PowerHub.", robots: { index: false, follow: false } };
export default function FilesPage() { return <FilesWorkspace />; }