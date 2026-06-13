import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { createVisitorSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (user.role === "STUDENT") {
      where.hostId = user.id;
    }

    const visitors = await prisma.visitor.findMany({
      where,
      include: { host: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(visitors);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    const body = await req.json();
    const parsed = createVisitorSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const { randomUUID } = await import("crypto");

    const visitor = await prisma.visitor.create({
      data: {
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        purpose: parsed.data.purpose,
        hostId: user.id,
        qrToken: randomUUID(),
        validFrom: parsed.data.validFrom ? new Date(parsed.data.validFrom) : undefined,
        validUntil: parsed.data.validUntil ? new Date(parsed.data.validUntil) : undefined,
      },
      include: { host: true },
    });

    return created(visitor);
  } catch (e) {
    return handleAuthError(e);
  }
}
