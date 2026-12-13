import { NextRequest } from "next/server";
import { generateChatResponse } from "@/lib/ai";
import { apiErrorResponse, requireUser } from "@/lib/firebase-admin";
import { reserveUsage } from "@/lib/usage";

export const runtime = "nodejs";

type ChatInputMessage = { role: "user" | "assistant"; content: string };

function isChatInputMessage(value: unknown): value is ChatInputMessage {
  return typeof value === "object"
    && value !== null
    && "role" in value
    && (value.role === "user" || value.role === "assistant")
    && "content" in value
    && typeof value.content === "string"
    && Boolean(value.content.trim())
    && value.content.length <= 20_000;
}

export async function POST(request: NextRequest) {
  try {
    const { userId, services } = await requireUser(request);
    const body = await request.json() as { message?: unknown; messages?: unknown };
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const candidateMessages: unknown = body.messages;
    const inputMessages: unknown[] = Array.isArray(candidateMessages) ? candidateMessages : [{ role: "user", content: message }];
    if (!inputMessages.length || inputMessages.length > 50 || !inputMessages.every(isChatInputMessage)) {
      return Response.json({ error: "Enter valid messages (up to 50 messages, 20,000 characters each)." }, { status: 400 });
    }
    const messages = inputMessages;
    await reserveUsage(services.db, userId, "chat");
    const reply = await generateChatResponse([{ role: "system", content: "You are AI PowerHub, a clear and useful assistant for general tasks. Be accurate and say when you are uncertain." }, ...messages]);
    return Response.json({ response: reply, message: reply });
  } catch (error) {
    return apiErrorResponse(error);
  }
}