import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { allocateRoomSchema } from "@/lib/validations";
import { ok, badRequest, notFound, handleAuthError } from "@/lib/api-helpers";

export async function POST(req: Request) {
  try {
    await requireRole("ADMIN");

    const body = await req.json();
    const parsed = allocateRoomSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const { studentId, roomId } = parsed.data;

    const student = await prisma.student.findUnique({ where: { id: studentId } });
    if (!student) return notFound("Student not found");

    const room = await prisma.room.findUnique({
      where: { id: roomId },
      include: { _count: { select: { students: true } } },
    });
    if (!room) return notFound("Room not found");
    if (room._count.students >= room.capacity) {
      return badRequest("Room is at full capacity");
    }

    const updated = await prisma.student.update({
      where: { id: studentId },
      data: { roomId },
      include: { user: true, room: { include: { hostel: true } } },
    });

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
