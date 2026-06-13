export const ROLES = {
  STUDENT: "STUDENT",
  WARDEN: "WARDEN",
  ADMIN: "ADMIN",
  SECURITY: "SECURITY",
  GUEST: "GUEST",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_ROUTES: Record<Role, string> = {
  STUDENT: "/student",
  WARDEN: "/warden",
  ADMIN: "/admin",
  SECURITY: "/security",
  GUEST: "/guest",
};

export const COMPLAINT_CATEGORIES = [
  "ELECTRICAL",
  "PLUMBING",
  "CLEANING",
  "FURNITURE",
  "NOISE",
  "SECURITY",
  "OTHER",
] as const;

export const COMPLAINT_STATUSES = [
  "PENDING",
  "IN_PROGRESS",
  "RESOLVED",
  "REJECTED",
] as const;

export const COMPLAINT_PRIORITIES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
] as const;

export const LEAVE_STATUSES = [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
] as const;

export const GATE_PASS_STATUSES = [
  "ACTIVE",
  "USED",
  "EXPIRED",
  "CANCELLED",
] as const;

export const BILL_STATUSES = [
  "PENDING",
  "PAID",
  "OVERDUE",
  "CANCELLED",
] as const;

export const BILL_TYPES = [
  "RENT",
  "MESS",
  "ELECTRICITY",
  "MAINTENANCE",
  "OTHER",
] as const;

export const MEAL_TYPES = [
  "BREAKFAST",
  "LUNCH",
  "DINNER",
] as const;

export const VISITOR_STATUSES = [
  "PENDING",
  "APPROVED",
  "CHECKED_IN",
  "CHECKED_OUT",
  "CANCELLED",
] as const;

export const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";
