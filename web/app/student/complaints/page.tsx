"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparkles } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  IN_PROGRESS: "neutral",
  RESOLVED: "success",
  REJECTED: "danger",
};

const PRIORITY_BADGE: Record<string, { label: string; variant: "success" | "warning" | "danger" | "neutral" }> = {
  LOW: { label: "Low", variant: "neutral" },
  MEDIUM: { label: "Medium", variant: "warning" },
  HIGH: { label: "High", variant: "danger" },
  CRITICAL: { label: "Critical", variant: "danger" },
};

const COMPLAINTS = [
  { id: "CMP-001", title: "Fan not working", category: "ELECTRICAL", status: "IN_PROGRESS", priority: "HIGH", date: "12 Jun 2026" },
  { id: "CMP-002", title: "Leaking tap in washroom", category: "PLUMBING", status: "PENDING", priority: "MEDIUM", date: "11 Jun 2026" },
  { id: "CMP-003", title: "Room not cleaned", category: "CLEANING", status: "RESOLVED", priority: "LOW", date: "09 Jun 2026" },
  { id: "CMP-004", title: "Broken chair", category: "FURNITURE", status: "PENDING", priority: "LOW", date: "08 Jun 2026" },
  { id: "CMP-005", title: "Loud music at night", category: "NOISE", status: "REJECTED", priority: "MEDIUM", date: "07 Jun 2026" },
];

export default function ComplaintsPage() {
  const router = useRouter();

  return (
    <>
      <Header
        title="My Complaints"
        breadcrumb={["Student", "Complaints"]}
        actions={
          <Button onClick={() => router.push("/student/complaints/new")}>New Complaint</Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>AI Priority</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPLAINTS.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-mono text-xs text-tertiary">{complaint.id}</TableCell>
                  <TableCell className="font-medium text-primary">{complaint.title}</TableCell>
                  <TableCell>{complaint.category}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[complaint.status]}>{complaint.status.replace("_", " ")}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-secondary">{complaint.priority}</span>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      <Sparkles className="h-3 w-3" />
                      {PRIORITY_BADGE[complaint.priority].label}
                    </span>
                  </TableCell>
                  <TableCell className="text-tertiary">{complaint.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
