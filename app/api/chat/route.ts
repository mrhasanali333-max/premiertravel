import { NextRequest } from "next/server";
import { assertAIConfigured, generateAIResponse } from "@/lib/ai";
import { apiErrorResponse, ApiError, requireUser } from "@/lib/firebase-admin";
import { reserveUsage } from "@/lib/usage";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const { userId, services } = await requireUser(request);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError("Send a valid chat request.", 400);
    const payload = body as { message?: unknown; messages?: unknown };
    const messages = Array.isArray(payload.messages) ? payload.messages : typeof payload.message === "string" ? [{ role: "user", content: payload.message }] : [];
    if (!messages.length || messages.length > 50) throw new ApiError("Enter a valid message (up to 50 messages per request).", 400);
    const validatedMessages: { role: "user" | "assistant"; content: string }[] = [];
    for (const item of messages) {
      if (!item || typeof item !== "object" || Array.isArray(item)) throw new ApiError("Every chat message must have a role and text.", 400);
      const message = item as { role?: unknown; content?: unknown };
      if ((message.role !== "user" && message.role !== "assistant") || typeof message.content !== "string" || !message.content.trim() || message.content.length > 20_000) {
        throw new ApiError("Every chat message must contain valid text and a supported role.", 400);
      }
      validatedMessages.push({ role: message.role, content: message.content.trim() });
    }
    if (validatedMessages.reduce((total, item) => total + item.content.length, 0) > 100_000) throw new ApiError("The combined chat history is too long.", 400);
    assertAIConfigured();
    await reserveUsage(services.db, userId, "chat");
    const reply = await generateAIResponse([{ role: "system", content: "You are AI PowerHub, a clear and useful general assistant. Be accurate and say when you are uncertain." }, ...validatedMessages]);
    return Response.json({ response: reply });
  } catch (error) {
    return apiErrorResponse(error);
  }
}