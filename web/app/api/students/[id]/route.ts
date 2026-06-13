import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { updateStudentSchema } from "@/lib/validations";
import { ok, badRequest, notFound, handleAuthError } from "@/lib/api-helpers";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;

    const student = await prisma.student.findUnique({
      where: { id },
      include: { user: true, room: { include: { hostel: true } } },
    });

    if (!student) return notFound("Student not found");
    return ok(student);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;

    const body = await req.json();
    const parsed = updateStudentSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return notFound("Student not found");

    const updated = await prisma.student.update({
      where: { id },
      data: parsed.data,
      include: { user: true, room: true },
    });

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
