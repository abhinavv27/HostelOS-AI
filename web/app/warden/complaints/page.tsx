"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  IN_PROGRESS: "neutral",
  RESOLVED: "success",
  REJECTED: "danger",
};

const PRIORITY_LABEL: Record<string, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  CRITICAL: "Critical",
};

const COMPLAINTS = [
  { student: "Rahul Sharma", room: "A-101", category: "ELECTRICAL", title: "Fan not working", status: "IN_PROGRESS", priority: "HIGH", date: "12 Jun 2026" },
  { student: "Priya Patel", room: "B-204", category: "PLUMBING", title: "Leaking tap in washroom", status: "PENDING", priority: "MEDIUM", date: "11 Jun 2026" },
  { student: "Arjun Singh", room: "A-305", category: "CLEANING", title: "Room not cleaned in 3 days", status: "PENDING", priority: "LOW", date: "10 Jun 2026" },
  { student: "Sneha Gupta", room: "C-112", category: "FURNITURE", title: "Broken study table", status: "PENDING", priority: "MEDIUM", date: "09 Jun 2026" },
  { student: "Vikram Reddy", room: "B-408", category: "NOISE", title: "Loud music after midnight", status: "RESOLVED", priority: "CRITICAL", date: "08 Jun 2026" },
  { student: "Ananya Iyer", room: "A-209", category: "ELECTRICAL", title: "Power socket not working", status: "PENDING", priority: "HIGH", date: "07 Jun 2026" },
];

export default function WardenComplaintsPage() {
  return (
    <>
      <Header
        title="Block Complaints"
        breadcrumb={["Warden", "Complaints"]}
      />

      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>AI Priority</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPLAINTS.map((c, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{c.student}</TableCell>
                  <TableCell className="font-mono text-xs text-tertiary">{c.room}</TableCell>
                  <TableCell>{c.category}</TableCell>
                  <TableCell className="text-primary">{c.title}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[c.status]}>{c.status.replace("_", " ")}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-secondary">{c.priority}</span>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      <Sparkles className="h-3 w-3" />
                      {PRIORITY_LABEL[c.priority]}
                    </span>
                  </TableCell>
                  <TableCell className="text-tertiary">{c.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
