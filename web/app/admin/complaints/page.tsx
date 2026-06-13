"use client";

import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparkles } from "lucide-react";

const COMPLAINTS = [
  { student: "Rahul Sharma", room: "A-101", category: "ELECTRICAL", status: "PENDING" as const, priority: "HIGH" as const, date: "12 Jun 2026" },
  { student: "Priya Patel", room: "B-204", category: "PLUMBING", status: "IN_PROGRESS" as const, priority: "MEDIUM" as const, date: "11 Jun 2026" },
  { student: "Amit Singh", room: "A-305", category: "CLEANING", status: "RESOLVED" as const, priority: "LOW" as const, date: "10 Jun 2026" },
  { student: "Sneha Reddy", room: "C-102", category: "FURNITURE", status: "PENDING" as const, priority: "MEDIUM" as const, date: "10 Jun 2026" },
  { student: "Arjun Nair", room: "B-110", category: "ELECTRICAL", status: "IN_PROGRESS" as const, priority: "CRITICAL" as const, date: "09 Jun 2026" },
  { student: "Meera Joshi", room: "A-208", category: "NOISE", status: "REJECTED" as const, priority: "LOW" as const, date: "08 Jun 2026" },
];

const statusVariant = {
  PENDING: "warning" as const,
  IN_PROGRESS: "neutral" as const,
  RESOLVED: "success" as const,
  REJECTED: "danger" as const,
};

const priorityVariant = {
  LOW: "neutral" as const,
  MEDIUM: "warning" as const,
  HIGH: "danger" as const,
  CRITICAL: "danger" as const,
};

export default function AdminComplaints() {
  return (
    <>
      <Header
        title="All Complaints"
        breadcrumb={["Admin", "Complaints"]}
      />

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>AI Priority</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPLAINTS.map((c) => (
              <TableRow key={`${c.student}-${c.date}`}>
                <TableCell className="font-medium text-primary">{c.student}</TableCell>
                <TableCell>{c.room}</TableCell>
                <TableCell>
                  <span className="text-secondary">{c.category}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[c.status]}>{c.status.replace("_", " ")}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-admin/60" />
                    <Badge variant={priorityVariant[c.priority]}>{c.priority}</Badge>
                  </div>
                </TableCell>
                <TableCell className="text-tertiary">{c.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
