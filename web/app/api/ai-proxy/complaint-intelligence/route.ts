import { requireRole } from "@/lib/auth";
import { aiProxySchema } from "@/lib/validations";
import { ok, badRequest, serverError, handleAuthError } from "@/lib/api-helpers";
import { AI_SERVICE_URL } from "@/lib/constants";

export async function POST(req: Request) {
  try {
    await requireRole("ADMIN", "WARDEN");

    const body = await req.json();
    const parsed = aiProxySchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const response = await fetch(`${AI_SERVICE_URL}/api/complaint-intelligence`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    if (!response.ok) {
      return serverError("AI service returned an error");
    }

    const data = await response.json();
    return ok(data);
  } catch (e) {
    if (e instanceof Error && (e.message === "Unauthorized" || e.message === "Forbidden")) {
      return handleAuthError(e);
    }
    return serverError(e);
  }
}
