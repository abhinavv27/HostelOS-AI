import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ok, serverError, handleAuthError } from "@/lib/api-helpers";
import { AI_SERVICE_URL } from "@/lib/constants";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await requireAuth();

    const body = await req.json().catch(() => ({}));
    const { hostelCode } = body;

    const response = await fetch(`${AI_SERVICE_URL}/ai/crowd-alert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hostelCode }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ error: "AI service returned an error" }));
      return NextResponse.json({ error: errorBody.error || "AI service error" }, { status: 503 });
    }

    const data = await response.json();

    if (data.alert_level && data.alert_level !== "NONE") {
      if (data.alerts && Array.isArray(data.alerts)) {
        for (const alert of data.alerts) {
          await prisma.aIInsight.create({
            data: {
              type: "CROWD_ALERT",
              title: alert.title || "Crowd Alert",
              content: alert.content || "",
              severity: data.alert_level,
              sourceTrace: data.reasoning_trace || null,
              relatedEntityId: hostelCode || null,
              relatedEntityType: hostelCode ? "HOSTEL" : null,
            },
          });
        }
      } else {
        await prisma.aIInsight.create({
          data: {
            type: "CROWD_ALERT",
            title: `Crowd Alert - ${data.alert_level}`,
            content: JSON.stringify(data),
            severity: data.alert_level,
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
