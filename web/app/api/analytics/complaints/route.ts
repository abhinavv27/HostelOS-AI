import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    await requireAuth();

    const complaints = await prisma.complaint.findMany();

    const byStatus: Record<string, number> = {};
    for (const c of complaints) {
      byStatus[c.status] = (byStatus[c.status] || 0) + 1;
    }

    const byPriority: Record<string, number> = {};
    for (const c of complaints) {
      byPriority[c.priority] = (byPriority[c.priority] || 0) + 1;
    }

    const byCategory: Record<string, number> = {};
    for (const c of complaints) {
      const cat = c.category || "OTHER";
      byCategory[cat] = (byCategory[cat] || 0) + 1;
    }

    return ok({
      total: complaints.length,
      byStatus,
      byPriority,
      byCategory,
    });
  } catch (e) {
    return handleAuthError(e);
  }
}
