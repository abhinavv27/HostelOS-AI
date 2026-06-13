import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { updateBillStatusSchema } from "@/lib/validations";
import { ok, badRequest, notFound, handleAuthError } from "@/lib/api-helpers";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;

    const bill = await prisma.bill.findUnique({ where: { id } });
    if (!bill) return notFound("Bill not found");

    const body = await req.json();
    const parsed = updateBillStatusSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const data: Record<string, unknown> = { status: parsed.data.status };
    if (parsed.data.status === "PAID") {
      data.paidAt = new Date();
    }

    const updated = await prisma.bill.update({
      where: { id },
      data,
      include: { user: true },
    });

    return ok(updated);
  } catch (e) {
    return handleAuthError(e);
  }
}
