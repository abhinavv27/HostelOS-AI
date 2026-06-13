import { prisma } from "@/lib/db";
import { requireAuth, requireRole } from "@/lib/auth";
import { createRoomSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(req.url);
    const hostelId = searchParams.get("hostelId");

    const where = hostelId ? { hostelId } : {};

    const rooms = await prisma.room.findMany({
      where,
      include: {
        hostel: true,
        students: { include: { user: true } },
      },
    });

    return ok(rooms);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    await requireRole("ADMIN");

    const body = await req.json();
    const parsed = createRoomSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const room = await prisma.room.create({
      data: parsed.data,
      include: { hostel: true },
    });

    return created(room);
  } catch (e) {
    return handleAuthError(e);
  }
}
