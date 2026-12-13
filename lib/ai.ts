import { ApiError } from "@/lib/firebase-admin";
import { assertExternalServicesEnabled } from "@/lib/external-services";

export type AIMessage = { role: "system" | "user" | "assistant"; content: string };

export interface AIProvider {
  generate(messages: AIMessage[]): Promise<string>;
}

function providerError(status: number) {
  if (status === 429) throw new ApiError("The AI provider is rate limiting requests. Try again shortly.", 429);
  if (status === 401 || status === 403) throw new ApiError("The AI provider rejected its credentials. Check the server configuration.", 503);
  throw new ApiError(`The AI provider returned an error (${status}). Try again later.`, 502);
}

class GeminiProvider implements AIProvider {
  async generate(messages: AIMessage[]) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new ApiError("AI is not configured. Add GEMINI_API_KEY to the server environment.", 503);
    const model = encodeURIComponent(process.env.GEMINI_MODEL || "gemini-2.5-flash");
    const systemInstruction = messages.filter((message) => message.role === "system").map((message) => message.content).join("\n\n");
    const contents = messages.filter((message) => message.role !== "system").map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));
    let response: Response;
    try {
      response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
          contents,
          generationConfig: { temperature: 0.6 },
        }),
        signal: AbortSignal.timeout(90_000),
      });
    } catch {
      throw new ApiError("The Gemini API could not be reached. Check the network and try again.", 502);
    }
    if (!response.ok) providerError(response.status);
    const result = await response.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const content = result.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
    if (!content) throw new ApiError("The AI provider returned an empty response. Try again.", 502);
    return content;
  }
}

class OpenAICompatibleProvider implements AIProvider {
  async generate(messages: AIMessage[]) {
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) throw new ApiError("AI is not configured. Add GEMINI_API_KEY or AI_API_KEY to the server environment.", 503);
    const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
    let response: Response;
    try {
      response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({ model: process.env.AI_MODEL || "gpt-4o-mini", messages, temperature: 0.6 }),
        signal: AbortSignal.timeout(90_000),
      });
    } catch {
      throw new ApiError("The AI provider could not be reached. Check AI_BASE_URL and try again.", 502);
    }
    if (!response.ok) providerError(response.status);
    const result = await response.json() as { choices?: { message?: { content?: string } }[] };
    const content = result.choices?.[0]?.message?.content;
    if (!content?.trim()) throw new ApiError("The AI provider returned an empty response. Try again.", 502);
    return content.trim();
  }
}

function selectedProviderKind(): "gemini" | "openai-compatible" {
  const configuredProvider = process.env.AI_PROVIDER?.toLowerCase();
  if (configuredProvider === "openai-compatible") return "openai-compatible";
  if (!configuredProvider && !process.env.GEMINI_API_KEY && process.env.AI_API_KEY) return "openai-compatible";
  if (!configuredProvider || configuredProvider === "gemini") return "gemini";
  throw new ApiError("AI_PROVIDER must be either gemini or openai-compatible.", 503);
}

function selectedProvider(): AIProvider {
  return selectedProviderKind() === "gemini" ? new GeminiProvider() : new OpenAICompatibleProvider();
}

export function assertAIConfigured() {
  assertExternalServicesEnabled();
  const provider = selectedProviderKind();
  if (provider === "gemini" && !process.env.GEMINI_API_KEY) throw new ApiError("AI is not configured. Add GEMINI_API_KEY to the server environment.", 503);
  if (provider === "openai-compatible" && !process.env.AI_API_KEY) throw new ApiError("AI is not configured. Add AI_API_KEY to the server environment.", 503);
}

export function generateAIResponse(messages: AIMessage[]) {
  if (!messages.length || messages.length > 51 || messages.some((item) => item.content.length > 20_000) || messages.reduce((total, item) => total + item.content.length, 0) > 100_000) {
    throw new ApiError("The request is empty or exceeds the supported message limits.", 400);
  }
  assertAIConfigured();
  return selectedProvider().generate(messages);
}
