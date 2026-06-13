import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { ok, notFound, handleAuthError } from "@/lib/api-helpers";
import { randomUUID } from "crypto";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireRole("WARDEN", "ADMIN");
    const { id } = await params;

    const leaveRequest = await prisma.leaveRequest.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!leaveRequest) return notFound("Leave request not found");

    const [updated] = await prisma.$transaction([
      prisma.leaveRequest.update({
        where: { id },
        data: { status: "APPROVED", approvedById: user.id },
      }),
      prisma.gatePass.create({
        data: {
          userId: leaveRequest.userId,
          leaveRequestId: id,
          qrToken: randomUUID(),
          validFrom: leaveRequest.startDate,
          validUntil: leaveRequest.endDate,
          status: "ACTIVE",
        },
      }),
    ]);

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
