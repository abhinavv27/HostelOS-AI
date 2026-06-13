import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { createComplaintSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (user.role === "STUDENT") {
      where.userId = user.id;
    }

    const complaints = await prisma.complaint.findMany({
      where,
      include: { user: true, aiInsight: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(complaints);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    const body = await req.json();
    const parsed = createComplaintSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const complaint = await prisma.complaint.create({
      data: {
        userId: user.id,
        title: parsed.data.title,
        description: parsed.data.description,
        category: parsed.data.category,
        priority: parsed.data.priority,
        imageUrl: parsed.data.imageUrl,
      },
      include: { user: true },
    });

    return created(complaint);
  } catch (e) {
    return handleAuthError(e);
  }
}
