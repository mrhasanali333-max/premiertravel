import { NextRequest } from "next/server";
import { assertAIConfigured, generateAIResponse } from "@/lib/ai";
import { apiErrorResponse, ApiError, requireUser } from "@/lib/firebase-admin";
import { reserveUsage } from "@/lib/usage";
import type { WritingOptions } from "@/types/tools";

const validTools = new Set(["article", "blog", "email", "cv", "cover-letter", "rewriter", "grammar", "translator", "summarizer"]);
const validTones = new Set(["professional", "friendly", "confident", "academic", "concise"]);
const validLengths = new Set(["short", "medium", "long"]);
const validLanguages = new Set(["English", "Spanish", "French", "German", "Arabic", "Urdu"]);

export async function POST(request: NextRequest) {
  try {
    const { userId, services } = await requireUser(request);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError("Send a valid writing request.", 400);
    const payload = body as { input?: unknown; options?: unknown };
    const input = typeof payload.input === "string" ? payload.input.trim() : "";
    if (!payload.options || typeof payload.options !== "object" || Array.isArray(payload.options)) throw new ApiError("Choose writing options first.", 400);
    const options = payload.options as Partial<WritingOptions>;
    if (!input) throw new ApiError("Add some text or instructions first.", 400);
    if (input.length > 15_000) throw new ApiError("Input must be shorter than 15,000 characters.", 400);
    if (typeof options.tool !== "string" || !validTools.has(options.tool)) throw new ApiError("Choose a valid writing tool.", 400);
    if (typeof options.tone !== "string" || !validTones.has(options.tone.toLowerCase())) throw new ApiError("Choose a supported writing tone.", 400);
    if (typeof options.length !== "string" || !validLengths.has(options.length.toLowerCase())) throw new ApiError("Choose a supported output length.", 400);
    if (typeof options.language !== "string" || !validLanguages.has(options.language)) throw new ApiError("Choose a supported output language.", 400);
    assertAIConfigured();
    await reserveUsage(services.db, userId, "writing");
    const prompt = `Task: ${options.tool}\nTone: ${options.tone}\nLength: ${options.length}\nLanguage: ${options.language}\n\nUser input:\n${input}\n\nProduce the requested result directly. Do not claim facts that are not supported by the input.`;
    const result = await generateAIResponse([{ role: "system", content: "You are the writing assistant in AI PowerHub. Follow the requested format and preserve user intent." }, { role: "user", content: prompt }]);
    return Response.json({ result });
  } catch (error) {
    return apiErrorResponse(error);
  }
}