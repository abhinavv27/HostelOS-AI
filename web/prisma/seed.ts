import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@hostelos.com" },
    update: {},
    create: {
      clerkId: "admin_clerk_id",
      email: "admin@hostelos.com",
      name: "Admin User",
      role: "ADMIN",
    },
  });

  const warden = await prisma.user.upsert({
    where: { email: "warden@hostelos.com" },
    update: {},
    create: {
      clerkId: "warden_clerk_id",
      email: "warden@hostelos.com",
      name: "Block Warden",
      role: "WARDEN",
    },
  });

  const security = await prisma.user.upsert({
    where: { email: "security@hostelos.com" },
    update: {},
    create: {
      clerkId: "security_clerk_id",
      email: "security@hostelos.com",
      name: "Gate Security",
      role: "SECURITY",
    },
  });

  const hostel = await prisma.hostel.upsert({
    where: { code: "BLOCK-B" },
    update: {},
    create: {
      name: "Block B",
      code: "BLOCK-B",
      address: "Main Campus, Block B",
      totalFloors: 3,
      totalRooms: 30,
    },
  });

  for (let floor = 1; floor <= 3; floor++) {
    for (let roomNum = 1; roomNum <= 10; roomNum++) {
      const roomNumber = `${floor}0${roomNum}`;
      await prisma.room.upsert({
        where: { hostelId_roomNumber: { hostelId: hostel.id, roomNumber } },
        update: {},
        create: {
          roomNumber,
          floor,
          hostelId: hostel.id,
          capacity: 2,
          rent: 5000 + floor * 500,
        },
      });
    }
  }

  const studentUser = await prisma.user.upsert({
    where: { email: "student@hostelos.com" },
    update: {},
    create: {
      clerkId: "student_clerk_id",
      email: "student@hostelos.com",
      name: "Rahul Student",
      role: "STUDENT",
    },
  });

  const room = await prisma.room.findFirst({
    where: { hostelId: hostel.id, floor: 2 },
  });

  if (room) {
    await prisma.student.upsert({
      where: { userId: studentUser.id },
      update: {},
      create: {
        userId: studentUser.id,
        regNo: "2024CS001",
        phone: "9876543210",
        roomId: room.id,
        enrollmentYear: 2024,
        parentName: "Mr. Sharma",
        parentPhone: "9876543211",
      },
    });
  }

  const student2 = await prisma.user.upsert({
    where: { email: "student2@hostelos.com" },
    update: {},
    create: {
      clerkId: "student2_clerk_id",
      email: "student2@hostelos.com",
      name: "Priya Patel",
      role: "STUDENT",
    },
  });

  const room2 = await prisma.room.findFirst({
    where: { hostelId: hostel.id, floor: 2, roomNumber: "202" },
  });

  if (room2) {
    await prisma.student.upsert({
      where: { userId: student2.id },
      update: {},
      create: {
        userId: student2.id,
        regNo: "2024CS002",
        phone: "9876543212",
        roomId: room2.id,
        enrollmentYear: 2024,
      },
    });
  }

  const complaint = await prisma.complaint.create({
    data: {
      userId: studentUser.id,
      title: "Burning smell from electrical socket",
      description:
        "There's a burning smell coming from the electrical socket near my desk. It started after using the heater last night. I'm worried about a fire hazard.",
      category: "ELECTRICAL",
      priority: "CRITICAL",
      status: "PENDING",
      aiStatus: "PENDING",
    },
  });

  console.log("Seed complete!");
  console.log(`  Admin: admin@hostelos.com`);
  console.log(`  Warden: warden@hostelos.com`);
  console.log(`  Security: security@hostelos.com`);
  console.log(`  Student: student@hostelos.com`);
  console.log(`  Student2: student2@hostelos.com`);
  console.log(`  Hostel: ${hostel.name} (30 rooms)`);
  console.log(`  Sample complaint: ${complaint.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
