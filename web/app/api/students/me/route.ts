import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, notFound, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const user = await requireAuth();

    const student = await prisma.student.findUnique({
      where: { userId: user.id },
      include: { user: true, room: { include: { hostel: true } } },
    });

    if (!student) {
      return notFound("Student profile not found");
    }

    return ok(student);
  } catch (e) {
    return handleAuthError(e);
  }
}
