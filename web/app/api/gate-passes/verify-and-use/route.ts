import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { verifyGatePassSchema } from "@/lib/validations";
import { ok, badRequest, notFound, handleAuthError, serverError } from "@/lib/api-helpers";
import { AI_SERVICE_URL } from "@/lib/constants";

export async function POST(req: Request) {
  try {
    const scanner = await requireRole("SECURITY");

    const body = await req.json();
    const parsed = verifyGatePassSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const gatePass = await prisma.gatePass.findUnique({
      where: { qrToken: parsed.data.qrToken },
      include: {
        user: { include: { student: true } },
        leaveRequest: true,
      },
    });

    if (!gatePass) {
      return ok({
        valid: false,
        action: "DENY_EXIT",
        decision: "DENIED",
        reason: "Invalid QR token",
        name: "Unknown",
      });
    }

    if (gatePass.status !== "ACTIVE") {
      return ok({
        valid: false,
        action: "DENY_EXIT",
        decision: "DENIED",
        reason: `Gate pass is ${gatePass.status.toLowerCase()}`,
        name: gatePass.user.name,
      });
    }

    const now = new Date();
    if (now < gatePass.validFrom) {
      return ok({
        valid: false,
        action: "DENY_EXIT",
        decision: "DENIED",
        reason: "Gate pass is not yet valid",
        name: gatePass.user.name,
      });
    }
    if (now > gatePass.validUntil) {
      return ok({
        valid: false,
        action: "DENY_EXIT",
        decision: "DENIED",
        reason: "Gate pass has expired",
        name: gatePass.user.name,
      });
    }

    let aiDecision = { allowed: true, reason: "Verified" };
    try {
      const aiRes = await fetch(`${AI_SERVICE_URL}/api/gate-verification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: {
            studentName: gatePass.user.name,
            regNo: gatePass.user.student?.regNo,
            reason: gatePass.leaveRequest?.reason,
            validFrom: gatePass.validFrom,
            validUntil: gatePass.validUntil,
          },
          entityId: gatePass.id,
        }),
      });
      if (aiRes.ok) {
        const aiData = await aiRes.json();
        aiDecision = aiData.allowed !== undefined
          ? { allowed: aiData.allowed, reason: aiData.reason || aiData.content || "AI verified" }
          : aiDecision;
      }
    } catch {
      // AI service unavailable - fallback to basic validation
    }

    if (!aiDecision.allowed) {
      await prisma.gateLog.create({
        data: {
          gatePassId: gatePass.id,
          scannedById: scanner.id,
          action: "DENY_EXIT",
          decision: "DENIED",
          reasoning: { aiReason: aiDecision.reason },
        },
      });

      return ok({
        valid: false,
        action: "DENY_EXIT",
        decision: "DENIED",
        reason: aiDecision.reason,
        name: gatePass.user.name,
      });
    }

    const [gateLog] = await prisma.$transaction([
      prisma.gateLog.create({
        data: {
          gatePassId: gatePass.id,
          scannedById: scanner.id,
          action: "ALLOW_EXIT",
          decision: "ALLOWED",
          reasoning: { aiReason: aiDecision.reason },
        },
        include: { gatePass: true },
      }),
      prisma.gatePass.update({
        where: { id: gatePass.id },
        data: { status: "USED", usedAt: now },
      }),
    ]);

    return ok({
      valid: true,
      action: "ALLOW_EXIT",
      decision: "ALLOWED",
      reason: aiDecision.reason,
      name: gatePass.user.name,
      gatePass: { id: gatePass.id, validFrom: gatePass.validFrom, validUntil: gatePass.validUntil },
    });
  } catch (e) {
    if (e instanceof Error && (e.message === "Unauthorized" || e.message === "Forbidden")) {
      return handleAuthError(e);
    }
    return serverError(e);
  }
}
