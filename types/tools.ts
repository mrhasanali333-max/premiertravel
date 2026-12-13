export type WritingTool = "article" | "blog" | "email" | "cv" | "cover-letter" | "rewriter" | "grammar" | "translator" | "summarizer" | "social-caption";
export type WritingOptions = { tool: WritingTool; tone: string; length: string; language: string };
export type StudyTool = "homework" | "notes" | "mcq" | "quiz" | "planner" | "explain";