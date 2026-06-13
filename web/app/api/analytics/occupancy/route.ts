import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { ok, handleAuthError } from "@/lib/api-helpers";

export async function GET() {
  try {
    await requireAuth();

    const hostels = await prisma.hostel.findMany({
      include: {
        rooms: {
          include: {
            _count: { select: { students: true } },
          },
        },
      },
    });

    let totalCapacity = 0;
    let totalOccupied = 0;
    const hostelStats = [];

    for (const hostel of hostels) {
      let hCapacity = 0;
      let hOccupied = 0;
      for (const room of hostel.rooms) {
        hCapacity += room.capacity;
        hOccupied += room._count.students;
      }
      totalCapacity += hCapacity;
      totalOccupied += hOccupied;
      hostelStats.push({
        hostelId: hostel.id,
        hostelName: hostel.name,
        totalRooms: hostel.rooms.length,
        totalCapacity: hCapacity,
        totalOccupied: hOccupied,
        occupancyRate: hCapacity > 0 ? Math.round((hOccupied / hCapacity) * 100) : 0,
      });
    }

    return ok({
      hostels: hostelStats,
      overall: {
        totalCapacity,
        totalOccupied,
        occupancyRate: totalCapacity > 0 ? Math.round((totalOccupied / totalCapacity) * 100) : 0,
      },
    });
  } catch (e) {
    return handleAuthError(e);
  }
}
