import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(req.url);
    const hostelId = searchParams.get("hostelId");

    const where: Record<string, unknown> = {};
    if (hostelId) where.hostelId = hostelId;

    const rooms = await prisma.room.findMany({
      where,
      include: {
        hostel: true,
        _count: { select: { students: true } },
      },
    });

    const available = [];
    for (const room of rooms) {
      if (room._count.students < room.capacity) {
        available.push(room);
      }
    }

    return ok(available);
  } catch (e) {
    return handleAuthError(e);
  }
}
