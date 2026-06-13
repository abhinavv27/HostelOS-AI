import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { updateComplaintStatusSchema } from "@/lib/validations";
import { ok, badRequest, notFound, forbidden, handleAuthError } from "@/lib/api-helpers";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;

    const complaint = await prisma.complaint.findUnique({
      where: { id },
      include: { user: true, aiInsight: true },
    });

    if (!complaint) return notFound("Complaint not found");

    if (user.role === "STUDENT" && complaint.userId !== user.id) {
      return forbidden();
    }

    return ok(complaint);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;

    const complaint = await prisma.complaint.findUnique({ where: { id } });
    if (!complaint) return notFound("Complaint not found");

    const body = await req.json();

    if (body.status) {
      if (user.role === "STUDENT") {
        return forbidden();
      }
      const parsed = updateComplaintStatusSchema.safeParse(body);
      if (!parsed.success) {
        return badRequest(parsed.error.message);
      }

      const updated = await prisma.complaint.update({
        where: { id },
        data: { status: parsed.data.status },
        include: { user: true },
      });

      return ok(updated);
    }

    return ok(complaint);
  } catch (e) {
    return handleAuthError(e);
  }
}
