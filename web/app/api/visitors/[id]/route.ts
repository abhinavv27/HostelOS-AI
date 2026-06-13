import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { updateVisitorStatusSchema } from "@/lib/validations";
import { ok, badRequest, notFound, forbidden, handleAuthError } from "@/lib/api-helpers";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;

    const visitor = await prisma.visitor.findUnique({ where: { id } });
    if (!visitor) return notFound("Visitor not found");

    if (user.role === "STUDENT" && visitor.hostId !== user.id) {
      return forbidden();
    }

    const body = await req.json();
    const parsed = updateVisitorStatusSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const updated = await prisma.visitor.update({
      where: { id },
      data: { status: parsed.data.status },
      include: { host: true },
    });

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
