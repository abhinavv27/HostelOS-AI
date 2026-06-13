import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ok, serverError, handleAuthError } from "@/lib/api-helpers";
import { AI_SERVICE_URL } from "@/lib/constants";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await requireRole("ADMIN");

    const body = await req.json().catch(() => ({}));
    const { hostelCode, month, year } = body;

    const response = await fetch(`${AI_SERVICE_URL}/ai/generate-monthly-report`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hostelCode, month, year }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ error: "AI service returned an error" }));
      return NextResponse.json({ error: errorBody.error || "AI service error" }, { status: 503 });
    }

    const data = await response.json();

    if (data.sections && Array.isArray(data.sections)) {
      for (const section of data.sections) {
        await prisma.aIInsight.create({
          data: {
            type: "MONTHLY_REPORT",
            title: section.title || "Monthly Report Section",
            content: section.content || "",
            severity: "INFO",
            sourceTrace: data.reasoning_trace || null,
            relatedEntityId: hostelCode || null,
            relatedEntityType: hostelCode ? "HOSTEL" : null,
          },
        });
      }
    }

    return ok(data);
  } catch (e) {
    if (e instanceof Error && (e.message === "Unauthorized" || e.message === "Forbidden")) {
      return handleAuthError(e);
    }
    return serverError(e);
  }
}
