import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, notFound, handleAuthError } from "@/lib/api-helpers";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;

    const room = await prisma.room.findUnique({
      where: { id },
      include: {
        hostel: true,
        students: { include: { user: true } },
      },
    });

    if (!room) return notFound("Room not found");
    return ok(room);
  } catch (e) {
    return handleAuthError(e);
  }
}
