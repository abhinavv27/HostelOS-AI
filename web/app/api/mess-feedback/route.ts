import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { createMessFeedbackSchema } from "@/lib/validations";
import { ok, created, badRequest, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const mealType = searchParams.get("mealType");

    const where: Record<string, unknown> = {};
    if (mealType) where.mealType = mealType;
    if (user.role === "STUDENT") {
      where.userId = user.id;
    }

    const feedback = await prisma.messFeedback.findMany({
      where,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    return ok(feedback);
  } catch (e) {
    return handleAuthError(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    const body = await req.json();
    const parsed = createMessFeedbackSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.message);
    }

    const feedback = await prisma.messFeedback.create({
      data: {
        userId: user.id,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
        mealType: parsed.data.mealType,
      },
      include: { user: true },
    });

    return created(feedback);
  } catch (e) {
    return handleAuthError(e);
  }
}
