import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { createGatePassSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (user.role === "STUDENT") {
      where.userId = user.id;
    }

    const gatePasses = await prisma.gatePass.findMany({
      where,
      include: { user: true, leaveRequest: true, gateLogs: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(gatePasses);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    const body = await req.json();
    const parsed = createGatePassSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const { randomUUID } = await import("crypto");

    const gatePass = await prisma.gatePass.create({
      data: {
        userId: user.id,
        leaveRequestId: parsed.data.leaveRequestId,
        qrToken: randomUUID(),
        validFrom: new Date(parsed.data.validFrom),
        validUntil: new Date(parsed.data.validUntil),
      },
      include: { user: true },
    });

    return created(gatePass);
  } catch (e) {
    return handleAuthError(e);
  }
}
