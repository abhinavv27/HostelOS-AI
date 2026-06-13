import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, notFound, forbidden, handleAuthError } from "@/lib/api-helpers";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;

    const gatePass = await prisma.gatePass.findUnique({
      where: { id },
      include: { user: true, leaveRequest: true, gateLogs: { include: { scannedBy: true } } },
    });

    if (!gatePass) return notFound("Gate pass not found");

    if (user.role === "STUDENT" && gatePass.userId !== user.id) {
      return forbidden();
    }

    return ok(gatePass);
  } catch (e) {
    return handleAuthError(e);
  }
}
