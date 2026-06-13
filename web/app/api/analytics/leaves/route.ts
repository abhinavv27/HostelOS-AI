import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    await requireAuth();

    const leaves = await prisma.leaveRequest.findMany();

    const byStatus: Record<string, number> = {};
    for (const l of leaves) {
      byStatus[l.status] = (byStatus[l.status] || 0) + 1;
    }

    const now = new Date();
    let activeLeaves = 0;
    for (const l of leaves) {
      if (l.startDate <= now && l.endDate >= now && l.status === "APPROVED") {
        activeLeaves++;
      }
    }

    return ok({
      total: leaves.length,
      byStatus,
      activeLeaves,
    });
  } catch (e) {
    return handleAuthError(e);
  }
}
