import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (type) where.type = type;
    if (user.role === "STUDENT") {
      where.userId = user.id;
    }

    const bills = await prisma.bill.findMany({
      where,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(bills);
  } catch (e) {
    return handleAuthError(e);
  }
}
