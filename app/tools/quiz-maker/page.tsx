import type { Metadata } from "next";
import { StudyWorkspace } from "@/components/StudyWorkspace";

export const metadata: Metadata = {
  title: "AI Quiz Maker | AI PowerHub",
  description: "Generate difficulty-based practice questions with answers and explanations.",
  alternates: { canonical: "/tools/quiz-maker" },
};

export default function QuizMakerPage() {
  return <StudyWorkspace initialTool="quiz" />;
}
