import "dotenv/config";
import { PrismaClient } from "./generated/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { randomUUID } from "crypto";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl: {
    rejectUnauthorized: false
  }
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Clearing existing data...");

  await prisma.$transaction([
    prisma.messFeedback.deleteMany(),
    prisma.gateLog.deleteMany(),
    prisma.gatePass.deleteMany(),
    prisma.visitor.deleteMany(),
    prisma.bill.deleteMany(),
    prisma.leaveRequest.deleteMany(),
    prisma.complaint.deleteMany(),
    prisma.aIInsight.deleteMany(),
    prisma.student.deleteMany(),
    prisma.room.deleteMany(),
    prisma.hostel.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  console.log("Creating hostels...");

  const blockA = await prisma.hostel.create({
    data: { name: "Block A", code: "BLOCK-A", address: "North Campus, Block A", totalFloors: 5, totalRooms: 50 },
  });
  const blockB = await prisma.hostel.create({
    data: { name: "Block B", code: "BLOCK-B", address: "Main Campus, Block B", totalFloors: 5, totalRooms: 50 },
  });
  const blockC = await prisma.hostel.create({
    data: { name: "Block C", code: "BLOCK-C", address: "South Campus, Block C", totalFloors: 4, totalRooms: 32 },
  });

  const roomMap = new Map<string, { id: string; roomNumber: string; floor: number; hostelId: string; capacity: number; rent: number }>();

  console.log("Creating rooms...");

  for (let floor = 1; floor <= 5; floor++) {
    for (let r = 1; r <= 10; r++) {
      const roomNumber = `A-${floor}${r.toString().padStart(2, "0")}`;
      const room = await prisma.room.create({
        data: { roomNumber, floor, hostelId: blockA.id, capacity: 2, rent: 6000 + floor * 500 },
      });
      roomMap.set(roomNumber, room);
    }
  }

  for (let floor = 1; floor <= 5; floor++) {
    for (let r = 1; r <= 10; r++) {
      const roomNumber = `B-${floor}${r.toString().padStart(2, "0")}`;
      const room = await prisma.room.create({
        data: { roomNumber, floor, hostelId: blockB.id, capacity: 2, rent: 7000 + floor * 500 },
      });
      roomMap.set(roomNumber, room);
    }
  }

  for (let floor = 1; floor <= 4; floor++) {
    for (let r = 1; r <= 8; r++) {
      const roomNumber = `C-${floor}${r.toString().padStart(2, "0")}`;
      const room = await prisma.room.create({
        data: { roomNumber, floor, hostelId: blockC.id, capacity: 3, rent: 5000 + floor * 400 },
      });
      roomMap.set(roomNumber, room);
    }
  }

  console.log("Creating users...");

  const staffUsers = await Promise.all([
    prisma.user.create({
      data: { clerkId: "user_seed_admin", email: "admin@hostelos.com", name: "Admin User", role: "ADMIN" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_warden", email: "warden@hostelos.com", name: "Block Warden", role: "WARDEN" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_security", email: "security@hostelos.com", name: "Gate Security", role: "SECURITY" },
    }),
  ]);

  const [admin, warden, security] = staffUsers;

  const studentUsers = await Promise.all([
    prisma.user.create({
      data: { clerkId: "user_seed_rahul", email: "rahul.sharma@hostel.edu", name: "Rahul Sharma", role: "STUDENT", phone: "+91 98765 43210" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_priya", email: "priya.patel@hostel.edu", name: "Priya Patel", role: "STUDENT", phone: "+91 98765 43211" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_arjun", email: "arjun.singh@hostel.edu", name: "Arjun Singh", role: "STUDENT", phone: "+91 98765 43212" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_sneha", email: "sneha.gupta@hostel.edu", name: "Sneha Gupta", role: "STUDENT", phone: "+91 98765 43213" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_vikram", email: "vikram.deshmukh@hostel.edu", name: "Vikram Deshmukh", role: "STUDENT", phone: "+91 98765 43214" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_ananya", email: "ananya.reddy@hostel.edu", name: "Ananya Reddy", role: "STUDENT", phone: "+91 98765 43215" },
    }),
    prisma.user.create({
      data: { clerkId: "user_seed_karan", email: "karan.mehta@hostel.edu", name: "Karan Mehta", role: "STUDENT", phone: "+91 98765 43216" },
    }),
  ]);

  const [rahul, priya, arjun, sneha, vikram, ananya, karan] = studentUsers;

  console.log("Creating student profiles...");

  await Promise.all([
    prisma.student.create({
      data: { userId: rahul.id, regNo: "2024CS001", phone: "+91 98765 43210", roomId: roomMap.get("B-204")!.id, enrollmentYear: 2024, parentName: "Mr. Ravi Sharma", parentPhone: "+91 98765 43200" },
    }),
    prisma.student.create({
      data: { userId: priya.id, regNo: "2024CS002", phone: "+91 98765 43211", roomId: roomMap.get("B-205")!.id, enrollmentYear: 2024, parentName: "Mrs. Kavita Patel", parentPhone: "+91 98765 43201" },
    }),
    prisma.student.create({
      data: { userId: arjun.id, regNo: "2024CS003", phone: "+91 98765 43212", roomId: roomMap.get("B-206")!.id, enrollmentYear: 2024, parentName: "Mr. Harpreet Singh", parentPhone: "+91 98765 43202" },
    }),
    prisma.student.create({
      data: { userId: sneha.id, regNo: "2024CS004", phone: "+91 98765 43213", roomId: roomMap.get("A-101")!.id, enrollmentYear: 2024, parentName: "Mr. Deepak Gupta", parentPhone: "+91 98765 43203" },
    }),
    prisma.student.create({
      data: { userId: vikram.id, regNo: "2024CS005", phone: "+91 98765 43214", roomId: roomMap.get("A-305")!.id, enrollmentYear: 2024, parentName: "Mrs. Sunita Deshmukh", parentPhone: "+91 98765 43204" },
    }),
    prisma.student.create({
      data: { userId: ananya.id, regNo: "2024CS006", phone: "+91 98765 43215", roomId: roomMap.get("C-102")!.id, enrollmentYear: 2024, parentName: "Mr. Suresh Reddy", parentPhone: "+91 98765 43205" },
    }),
    prisma.student.create({
      data: { userId: karan.id, regNo: "2024CS007", phone: "+91 98765 43216", roomId: roomMap.get("B-310")!.id, enrollmentYear: 2024, parentName: "Mrs. Pooja Mehta", parentPhone: "+91 98765 43206" },
    }),
  ]);

  console.log("Creating AI insights...");

  const electricalInsight = await prisma.aIInsight.create({
    data: {
      type: "COMPLAINT_INTELLIGENCE",
      title: "Electrical hazard pattern detected",
      content: "Multiple electrical complaints have been reported on Block B Floor 2. Inspection recommended for the entire floor's wiring. Potential overload from heater usage during winter months.",
      severity: "HIGH",
      sourceTrace: { complaintIds: [], floor: 2, block: "B", recommendation: "Schedule electrical audit within 48 hours" },
      relatedEntityType: "Complaint",
    },
  });

  const monthlyReport = await prisma.aIInsight.create({
    data: {
      type: "MONTHLY_REPORT",
      title: "June 2026 - Monthly Summary",
      content: "Total complaints resolved: 12. Pending: 8. Most common category: ELECTRICAL (35%). Peak complaint time: 9-11 PM. Student satisfaction rate: 78%.",
      severity: "INFO",
      sourceTrace: { period: "2026-06", totalComplaints: 20, resolved: 12, topCategory: "ELECTRICAL" },
    },
  });

  console.log("Creating complaints...");

  const complaints = await Promise.all([
    prisma.complaint.create({
      data: {
        userId: rahul.id, title: "Burning smell from electrical socket", priority: "CRITICAL", category: "ELECTRICAL", status: "PENDING", aiStatus: "PENDING", aiInsightId: electricalInsight.id,
        description: "There's a burning smell coming from the electrical socket near my desk. It started after using the heater last night. I'm worried about a fire hazard.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: priya.id, title: "Water leakage in bathroom", priority: "HIGH", category: "PLUMBING", status: "IN_PROGRESS", aiStatus: "COMPLETE",
        description: "Water is leaking from the bathroom ceiling since yesterday. The drip is constant and the paint is starting to peel. Needs immediate plumbing inspection.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: arjun.id, title: "Loud music from room 208 past midnight", priority: "MEDIUM", category: "NOISE", status: "PENDING", aiStatus: "PENDING",
        description: "Room 208 has been playing loud music past midnight for the last three days. I have requested them politely twice but it continues.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: sneha.id, title: "Broken study chair", priority: "LOW", category: "FURNITURE", status: "PENDING", aiStatus: "PENDING",
        description: "The left leg of my study chair is broken. It wobbles when I sit and I'm worried it might collapse completely.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: vikram.id, title: "AC not cooling properly", priority: "HIGH", category: "ELECTRICAL", status: "RESOLVED", aiStatus: "COMPLETE",
        description: "The AC in room A-305 has been blowing warm air since last week. The temperature stays at 28 degrees even when set to 18. Filter was cleaned but no improvement.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: ananya.id, title: "Common area kitchen needs deep cleaning", priority: "MEDIUM", category: "CLEANING", status: "IN_PROGRESS", aiStatus: "PENDING",
        description: "The common kitchen on Floor 1 has cockroaches near the sink. Trash bins haven't been emptied in two days and there's mold in the corner.",
      },
    }),
    prisma.complaint.create({
      data: {
        userId: karan.id, title: "Suspicious person near main gate at night", priority: "CRITICAL", category: "SECURITY", status: "REJECTED", aiStatus: "COMPLETE",
        description: "I saw someone trying to climb the side gate at around 2 AM. They ran away when the watchman shone a light. Seen near the staff parking lot.",
      },
    }),
  ]);

  const rahulComplaint = complaints[0];

  await prisma.aIInsight.update({
    where: { id: electricalInsight.id },
    data: {
      sourceTrace: { complaintIds: [rahulComplaint.id], floor: 2, block: "B", recommendation: "Schedule electrical audit within 48 hours" },
      relatedEntityId: rahulComplaint.id,
    },
  });

  console.log("Creating leave requests...");

  const leaveRequests = await Promise.all([
    prisma.leaveRequest.create({
      data: {
        userId: rahul.id, startDate: new Date("2026-06-20"), endDate: new Date("2026-06-30"), reason: "Summer break - travelling home to Delhi", status: "APPROVED", approvedById: warden.id,
      },
    }),
    prisma.leaveRequest.create({
      data: {
        userId: priya.id, startDate: new Date("2026-07-05"), endDate: new Date("2026-07-08"), reason: "Attending cousin's wedding in Mumbai", status: "APPROVED", approvedById: warden.id,
      },
    }),
    prisma.leaveRequest.create({
      data: {
        userId: arjun.id, startDate: new Date("2026-06-15"), endDate: new Date("2026-06-17"), reason: "Medical emergency - dental surgery scheduled", status: "PENDING",
      },
    }),
    prisma.leaveRequest.create({
      data: {
        userId: sneha.id, startDate: new Date("2026-07-10"), endDate: new Date("2026-07-12"), reason: "Personal - sister's engagement ceremony", status: "PENDING",
      },
    }),
    prisma.leaveRequest.create({
      data: {
        userId: vikram.id, startDate: new Date("2026-06-12"), endDate: new Date("2026-06-14"), reason: "Weekend trip to Goa with friends", status: "APPROVED", approvedById: warden.id,
      },
    }),
  ]);

  const [rahulLeave, priyaLeave, , , vikramLeave] = leaveRequests;

  console.log("Creating gate passes...");

  await Promise.all([
    prisma.gatePass.create({
      data: {
        userId: rahul.id, leaveRequestId: rahulLeave.id, qrToken: randomUUID(), status: "ACTIVE", validFrom: new Date("2026-06-20"), validUntil: new Date("2026-06-30"),
      },
    }),
    prisma.gatePass.create({
      data: {
        userId: priya.id, leaveRequestId: priyaLeave.id, qrToken: randomUUID(), status: "ACTIVE", validFrom: new Date("2026-07-05"), validUntil: new Date("2026-07-08"),
      },
    }),
    prisma.gatePass.create({
      data: {
        userId: vikram.id, leaveRequestId: vikramLeave.id, qrToken: randomUUID(), status: "ACTIVE", validFrom: new Date("2026-06-12"), validUntil: new Date("2026-06-14"),
      },
    }),
  ]);

  console.log("Creating visitors...");

  await Promise.all([
    prisma.visitor.create({
      data: {
        name: "Amit Verma", phone: "+91 99887 76651", email: "amit.verma@email.com", purpose: "Family visit - parents visiting son", hostId: rahul.id, status: "PENDING", qrToken: randomUUID(), validFrom: new Date("2026-06-20"),
      },
    }),
    prisma.visitor.create({
      data: {
        name: "Neha Patel", phone: "+91 99887 76652", email: "neha.patel@email.com", purpose: "Sister visiting", hostId: priya.id, status: "APPROVED", qrToken: randomUUID(), validFrom: new Date("2026-06-18"),
      },
    }),
    prisma.visitor.create({
      data: {
        name: "Rohan Singh", phone: "+91 99887 76653", purpose: "Friend visit - college batchmate from another hostel", hostId: arjun.id, status: "CHECKED_IN", qrToken: randomUUID(), validFrom: new Date("2026-06-13"),
      },
    }),
    prisma.visitor.create({
      data: {
        name: "Mr. & Mrs. Deshmukh", phone: "+91 99887 76654", purpose: "Parents visiting", hostId: vikram.id, status: "CANCELLED", validFrom: new Date("2026-06-10"),
      },
    }),
  ]);

  console.log("Creating bills...");

  const now = new Date();
  const dueDate = new Date(now.getFullYear(), now.getMonth() + 1, 5);

  await Promise.all([
    // Rahul's bills
    prisma.bill.create({ data: { userId: rahul.id, amount: 8500, type: "RENT", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: rahul.id, amount: 3500, type: "MESS", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: rahul.id, amount: 1200, type: "ELECTRICITY", status: "PENDING", dueDate } }),
    // Priya's bills
    prisma.bill.create({ data: { userId: priya.id, amount: 8500, type: "RENT", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: priya.id, amount: 3500, type: "MESS", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: priya.id, amount: 980, type: "ELECTRICITY", status: "PENDING", dueDate } }),
    // Arjun's bills
    prisma.bill.create({ data: { userId: arjun.id, amount: 8500, type: "RENT", status: "OVERDUE", dueDate: new Date(now.getFullYear(), now.getMonth() - 1, 5) } }),
    prisma.bill.create({ data: { userId: arjun.id, amount: 3500, type: "MESS", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: arjun.id, amount: 1100, type: "ELECTRICITY", status: "PENDING", dueDate } }),
    // Sneha's bills
    prisma.bill.create({ data: { userId: sneha.id, amount: 7000, type: "RENT", status: "PENDING", dueDate } }),
    prisma.bill.create({ data: { userId: sneha.id, amount: 3500, type: "MESS", status: "PENDING", dueDate } }),
    prisma.bill.create({ data: { userId: sneha.id, amount: 850, type: "ELECTRICITY", status: "PENDING", dueDate } }),
    // Vikram's bills
    prisma.bill.create({ data: { userId: vikram.id, amount: 7000, type: "RENT", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: vikram.id, amount: 3500, type: "MESS", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: vikram.id, amount: 1500, type: "ELECTRICITY", status: "OVERDUE", dueDate: new Date(now.getFullYear(), now.getMonth() - 1, 5) } }),
    // Ananya's bills
    prisma.bill.create({ data: { userId: ananya.id, amount: 5800, type: "RENT", status: "PENDING", dueDate } }),
    prisma.bill.create({ data: { userId: ananya.id, amount: 2500, type: "MESS", status: "PENDING", dueDate } }),
    prisma.bill.create({ data: { userId: ananya.id, amount: 720, type: "ELECTRICITY", status: "PAID", dueDate, paidAt: new Date() } }),
    // Karan's bills
    prisma.bill.create({ data: { userId: karan.id, amount: 8500, type: "RENT", status: "PAID", dueDate, paidAt: new Date() } }),
    prisma.bill.create({ data: { userId: karan.id, amount: 3500, type: "MESS", status: "PENDING", dueDate } }),
    prisma.bill.create({ data: { userId: karan.id, amount: 1350, type: "ELECTRICITY", status: "PAID", dueDate, paidAt: new Date() } }),
  ]);

  console.log("Creating mess feedback...");

  await Promise.all([
    prisma.messFeedback.create({ data: { userId: rahul.id, rating: 4, comment: "Good food today, especially the paneer", mealType: "DINNER", date: new Date("2026-06-10") } }),
    prisma.messFeedback.create({ data: { userId: priya.id, rating: 2, comment: "Rice was undercooked and dal was too salty", mealType: "LUNCH", date: new Date("2026-06-11") } }),
    prisma.messFeedback.create({ data: { userId: arjun.id, rating: 5, comment: "Best biryani ever! Need more such dishes", mealType: "DINNER", date: new Date("2026-06-12") } }),
    prisma.messFeedback.create({ data: { userId: sneha.id, rating: 3, comment: "Decent breakfast but need more variety in parathas", mealType: "BREAKFAST", date: new Date("2026-06-09") } }),
    prisma.messFeedback.create({ data: { userId: vikram.id, rating: 1, comment: "Found a hair in the sabzi. Very unhygienic.", mealType: "LUNCH", date: new Date("2026-06-08") } }),
  ]);

  console.log("");
  console.log("=== Seed Complete ===");
  console.log("Hostels:");
  console.log(`  ${blockA.name} (${blockA.code}) - ${blockA.totalRooms} rooms`);
  console.log(`  ${blockB.name} (${blockB.code}) - ${blockB.totalRooms} rooms`);
  console.log(`  ${blockC.name} (${blockC.code}) - ${blockC.totalRooms} rooms`);
  console.log("Users:");
  console.log(`  Admin:   admin@hostelos.com`);
  console.log(`  Warden:  warden@hostelos.com`);
  console.log(`  Security: security@hostelos.com`);
  console.log(`  Student: rahul.sharma@hostel.edu (B-204)`);
  console.log(`  Student: priya.patel@hostel.edu (B-205)`);
  console.log(`  Student: arjun.singh@hostel.edu (B-206)`);
  console.log(`  Student: sneha.gupta@hostel.edu (A-101)`);
  console.log(`  Student: vikram.deshmukh@hostel.edu (A-305)`);
  console.log(`  Student: ananya.reddy@hostel.edu (C-102)`);
  console.log(`  Student: karan.mehta@hostel.edu (B-310)`);
  console.log(`Complaints: ${complaints.length} created`);
  console.log(`Leaves: ${leaveRequests.length} created (${leaveRequests.filter(l => l.status === "APPROVED").length} approved)`);
  console.log(`Bills: 21 created (7 students x 3 types)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
