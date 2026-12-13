import { NextRequest } from "next/server";
import { apiErrorResponse, ApiError, requireAdmin } from "@/lib/firebase-admin";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { services } = await requireAdmin(request);
    const pageToken = request.nextUrl.searchParams.get("pageToken") || undefined;
    const result = await services.auth.listUsers(100, pageToken);
    return Response.json({
      users: result.users.map((user) => ({ uid: user.uid, email: user.email || "", displayName: user.displayName || "", disabled: user.disabled, admin: user.customClaims?.admin === true })),
      nextPageToken: result.pageToken || null,
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { userId, services } = await requireAdmin(request);
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError("Send a valid account update.", 400);
    const payload = body as { uid?: unknown; disabled?: unknown };
    if (typeof payload.uid !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(payload.uid) || typeof payload.disabled !== "boolean") {
      throw new ApiError("Choose a valid user and account status.", 400);
    }
    if (payload.uid === userId) throw new ApiError("You cannot change your own administrator account status here.", 400);
    const target = await services.auth.getUser(payload.uid);
    if (target.customClaims?.admin === true) throw new ApiError("Administrator accounts cannot be disabled from this screen.", 403);
    await services.auth.updateUser(payload.uid, { disabled: payload.disabled });
    return Response.json({ uid: payload.uid, disabled: payload.disabled });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
