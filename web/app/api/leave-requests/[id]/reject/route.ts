import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { ok, notFound, handleAuthError } from "@/lib/api-helpers";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireRole("WARDEN", "ADMIN");
    const { id } = await params;

    const leaveRequest = await prisma.leaveRequest.findUnique({ where: { id } });
    if (!leaveRequest) return notFound("Leave request not found");

    const updated = await prisma.leaveRequest.update({
      where: { id },
      data: {
        status: "REJECTED",
        approvedById: user.id,
      },
      include: { user: true, approvedBy: true },
    });

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
