import { z } from "zod";

export const createStudentSchema = z.object({
  regNo: z.string().min(1),
  phone: z.string().min(10).max(15),
  roomId: z.string().optional(),
  enrollmentYear: z.number().int().min(2000).max(2100),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
});

export const updateStudentSchema = z.object({
  phone: z.string().min(10).max(15).optional(),
  roomId: z.string().optional().nullable(),
  parentName: z.string().optional().nullable(),
  parentPhone: z.string().optional().nullable(),
});

export const createRoomSchema = z.object({
  roomNumber: z.string().min(1),
  floor: z.number().int().min(0),
  hostelId: z.string().min(1),
  capacity: z.number().int().min(1).max(10).default(2),
  rent: z.number().min(0).default(0),
});

export const allocateRoomSchema = z.object({
  studentId: z.string().min(1),
  roomId: z.string().min(1),
});

export const createComplaintSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(2000),
  category: z.enum(["ELECTRICAL", "PLUMBING", "CLEANING", "FURNITURE", "NOISE", "SECURITY", "OTHER"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  imageUrl: z.string().url().optional(),
});

export const updateComplaintStatusSchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "RESOLVED", "REJECTED"]),
});

export const createLeaveRequestSchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  reason: z.string().min(1).max(1000),
});

export const createGatePassSchema = z.object({
  validFrom: z.string().datetime(),
  validUntil: z.string().datetime(),
  leaveRequestId: z.string().optional(),
});

export const verifyGatePassSchema = z.object({
  qrToken: z.string().min(1),
});

export const createVisitorSchema = z.object({
  name: z.string().min(1).max(200),
  phone: z.string().min(10).max(15),
  email: z.string().email().optional(),
  purpose: z.string().min(1).max(500),
  validFrom: z.string().datetime().optional(),
  validUntil: z.string().datetime().optional(),
});

export const updateVisitorStatusSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "CHECKED_IN", "CHECKED_OUT", "CANCELLED"]),
});

export const updateBillStatusSchema = z.object({
  status: z.enum(["PENDING", "PAID", "OVERDUE", "CANCELLED"]),
});

export const createMessFeedbackSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
  mealType: z.enum(["BREAKFAST", "LUNCH", "DINNER"]),
});

export const aiProxySchema = z.object({
  content: z.any(),
  entityId: z.string().optional(),
});
