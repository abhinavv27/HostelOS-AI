import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { verifyGatePassSchema } from "@/lib/validations";
import { ok, badRequest, notFound, handleAuthError } from "@/lib/api-helpers";

export async function POST(req: Request) {
  try {
    await requireRole("SECURITY");

    const body = await req.json();
    const parsed = verifyGatePassSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const gatePass = await prisma.gatePass.findUnique({
      where: { qrToken: parsed.data.qrToken },
      include: { user: { include: { student: true } } },
    });

    if (!gatePass) return notFound("Invalid QR token");

    const now = new Date();
    if (gatePass.status !== "ACTIVE") {
      return ok({ valid: false, reason: `Gate pass is ${gatePass.status.toLowerCase()}` });
    }
    if (now < gatePass.validFrom) {
      return ok({ valid: false, reason: "Gate pass is not yet valid" });
    }
    if (now > gatePass.validUntil) {
      return ok({ valid: false, reason: "Gate pass has expired" });
    }

    return ok({ valid: true, gatePass });
  } catch (e) {
    return handleAuthError(e);
  }
}
