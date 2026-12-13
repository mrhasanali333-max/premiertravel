import type { Metadata } from "next";
import { VoiceWorkspace } from "@/components/VoiceWorkspace";

export const metadata: Metadata = { title: "AI Voice Tools", description: "Transcribe audio and create speech using AI PowerHub voice tools.", robots: { index: false, follow: false } };
export default function VoicePage() { return <VoiceWorkspace />; }