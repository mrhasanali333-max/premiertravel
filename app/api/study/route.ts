import { NextRequest } from "next/server";
import { assertAIConfigured, generateAIResponse } from "@/lib/ai";
import { apiErrorResponse, ApiError, requireUser } from "@/lib/firebase-admin";
import { reserveUsage } from "@/lib/usage";
import type { StudyTool } from "@/types/tools";

const validTools = new Set<StudyTool>(["homework", "notes", "mcq", "quiz", "planner", "explain"]);
const validDifficulties = new Set(["Easy", "Medium", "Hard"]);
const validLanguages = new Set(["English", "Spanish", "French", "German", "Arabic", "Urdu"]);

export async function POST(request: NextRequest) {
  try {
    const { userId, services } = await requireUser(request);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError("Send a valid study request.", 400);
    const payload = body as { tool?: unknown; input?: unknown; count?: unknown; difficulty?: unknown; language?: unknown };
    if (typeof payload.tool !== "string" || !validTools.has(payload.tool as StudyTool)) throw new ApiError("Choose a supported study tool.", 400);
    const input = typeof payload.input === "string" ? payload.input.trim() : "";
    if (!input) throw new ApiError("Enter a topic or question first.", 400);
    if (input.length > 12_000) throw new ApiError("Input must be shorter than 12,000 characters.", 400);
    const count = payload.count === undefined ? 5 : payload.count;
    if (typeof count !== "number" || !Number.isInteger(count) || count < 1 || count > 20) throw new ApiError("Choose between 1 and 20 questions.", 400);
    const difficulty = payload.difficulty === undefined ? "Medium" : payload.difficulty;
    const language = payload.language === undefined ? "English" : payload.language;
    if (typeof difficulty !== "string" || !validDifficulties.has(difficulty)) throw new ApiError("Choose a supported difficulty.", 400);
    if (typeof language !== "string" || !validLanguages.has(language)) throw new ApiError("Choose a supported language.", 400);
    assertAIConfigured();
    await reserveUsage(services.db, userId, "study");
    const prompt = `Study tool: ${payload.tool}\nNumber of questions: ${count}\nDifficulty: ${difficulty}\nLanguage: ${language}\n\nQuestion or topic:\n${input}\n\nFor homework, explain the reasoning step by step and finish with one practice question. For MCQ or quiz, provide numbered questions, four lettered options, the correct answer, and a concise explanation. For notes, provide a structured summary. For planner, make a realistic schedule. For explain, teach the concept clearly.`;
    const result = await generateAIResponse([{ role: "system", content: "You are a patient study assistant. Show reasoning steps at a useful level without inventing facts." }, { role: "user", content: prompt }]);
    const history = services.db.collection("history").doc();
    await history.set({ id: history.id, userId, type: "study", title: `${payload.tool}: ${input.slice(0, 70)}`, createdAt: new Date() });
    return Response.json({ result });
  } catch (error) {
    return apiErrorResponse(error);
  }
}