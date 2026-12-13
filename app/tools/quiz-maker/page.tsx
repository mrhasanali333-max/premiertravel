import type { Metadata } from "next";
import { PowerToolWorkspace } from "@/components/PowerToolWorkspace";

export const metadata: Metadata = { title: "AI Quiz Maker", description: "Create practice quizzes from your study notes with AI PowerHub.", robots: { index: false, follow: false } };

export default function QuizMakerPage() {
  return <PowerToolWorkspace tool="quiz-maker" />;
}
