import type { Metadata } from "next";
import { VoiceWorkspace } from "@/components/VoiceWorkspace";

export const metadata: Metadata = { title: "AI Voice Tools | AI PowerHub", description: "Transcribe audio and create speech when a supported voice provider is configured.", alternates: { canonical: "/tools/voice" } };
export default function VoicePage() { return <VoiceWorkspace />; }