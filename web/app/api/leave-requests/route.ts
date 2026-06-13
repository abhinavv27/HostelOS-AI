import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { createLeaveRequestSchema } from "@/lib/validations";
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

    const leaveRequests = await prisma.leaveRequest.findMany({
      where,
      include: { user: true, approvedBy: true, gatePasses: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(leaveRequests);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    const body = await req.json();
    const parsed = createLeaveRequestSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const leaveRequest = await prisma.leaveRequest.create({
      data: {
        userId: user.id,
        startDate: new Date(parsed.data.startDate),
        endDate: new Date(parsed.data.endDate),
        reason: parsed.data.reason,
      },
      include: { user: true },
    });

    return created(leaveRequest);
  } catch (e) {
    return handleAuthError(e);
  }
}
