import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    await requireAuth();

    const visitors = await prisma.visitor.findMany();

    const byStatus: Record<string, number> = {};
    for (const v of visitors) {
      byStatus[v.status] = (byStatus[v.status] || 0) + 1;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let todayVisitors = 0;
    for (const v of visitors) {
      if (new Date(v.createdAt) >= today) {
        todayVisitors++;
      }
    }

    return ok({
      total: visitors.length,
      byStatus,
      todayVisitors,
    });
  } catch (e) {
    return handleAuthError(e);
  }
}
