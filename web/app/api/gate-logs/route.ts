import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET(req: Request) {
  try {
    await requireRole("SECURITY", "ADMIN");

    const { searchParams } = new URL(req.url);
    const limit = Math.min(Number(searchParams.get("limit")) || 50, 200);

    const logs = await prisma.gateLog.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        gatePass: {
          include: {
            user: { include: { student: true } },
          },
        },
        scannedBy: true,
      },
    });

    const formatted = logs.map((log) => ({
      id: log.id,
      student: log.gatePass.user.name,
      room: log.gatePass.user.student?.roomId ?? "-",
      type: log.action === "ALLOW_EXIT" || log.action === "DENY_EXIT" ? "Exit" : "Entry",
      action: log.action,
      decision: log.decision,
      datetime: log.createdAt.toISOString(),
      verifiedBy: log.scannedBy?.name ?? "System",
    }));

    return ok(formatted);
  } catch (e) {
    return handleAuthError(e);
  }
}
