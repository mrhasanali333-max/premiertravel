import { NextRequest } from "next/server";
import { apiErrorResponse, requireAdmin } from "@/lib/firebase-admin";
import { tools } from "@/lib/tools";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { services } = await requireAdmin(request);
    const [profiles, conversations, files, history] = await Promise.all([
      services.db.collection("users").count().get(),
      services.db.collection("conversations").count().get(),
      services.db.collection("files").count().get(),
      services.db.collection("history").count().get(),
    ]);
    return Response.json({
      counts: { profiles: profiles.data().count, conversations: conversations.data().count, files: files.data().count, savedResults: history.data().count },
      tools: tools.map(({ id, name, category, status, route }) => ({ id, name, category, status, route })),
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
