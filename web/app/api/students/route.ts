import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { createStudentSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    await requireRole("ADMIN");
    const students = await prisma.student.findMany({
      include: { user: true, room: { include: { hostel: true } } },
    });
    return ok(students);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireRole("STUDENT");

    const body = await req.json();
    const parsed = createStudentSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const existing = await prisma.student.findUnique({ where: { userId: user.id } });
    if (existing) {
      return badRequest("Student profile already exists");
    }

    const student = await prisma.student.create({
      data: {
        userId: user.id,
        regNo: parsed.data.regNo,
        phone: parsed.data.phone,
        roomId: parsed.data.roomId,
        enrollmentYear: parsed.data.enrollmentYear,
        parentName: parsed.data.parentName,
        parentPhone: parsed.data.parentPhone,
      },
      include: { user: true, room: true },
    });

    return created(student);
  } catch (e) {
    return handleAuthError(e);
  }
}
