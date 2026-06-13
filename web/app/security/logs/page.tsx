"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ALLOWED: "success",
  DENIED: "danger",
};

const GATE_LOGS = [
  { student: "Rahul Sharma", room: "A-101", type: "Exit", datetime: "13 Jun 2026, 2:30 PM", verifiedBy: "Security A", status: "ALLOWED" },
  { student: "Priya Patel", room: "B-204", type: "Entry", datetime: "13 Jun 2026, 2:15 PM", verifiedBy: "Security B", status: "ALLOWED" },
  { student: "Arjun Singh", room: "A-305", type: "Exit", datetime: "13 Jun 2026, 1:45 PM", verifiedBy: "Security A", status: "DENIED" },
  { student: "Sneha Gupta", room: "C-112", type: "Entry", datetime: "13 Jun 2026, 1:20 PM", verifiedBy: "Security B", status: "ALLOWED" },
  { student: "Vikram Reddy", room: "B-408", type: "Exit", datetime: "13 Jun 2026, 12:55 PM", verifiedBy: "Security A", status: "ALLOWED" },
  { student: "Ananya Iyer", room: "A-209", type: "Entry", datetime: "13 Jun 2026, 12:30 PM", verifiedBy: "Security B", status: "ALLOWED" },
  { student: "Rohit Verma", room: "C-301", type: "Exit", datetime: "13 Jun 2026, 11:45 AM", verifiedBy: "Security A", status: "DENIED" },
  { student: "Neha Kapoor", room: "B-105", type: "Entry", datetime: "13 Jun 2026, 11:00 AM", verifiedBy: "Security B", status: "ALLOWED" },
];

export default function SecurityLogsPage() {
  const [search, setSearch] = useState("");

  const filtered = GATE_LOGS.filter(
    (log) =>
      log.student.toLowerCase().includes(search.toLowerCase()) ||
      log.room.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header
        title="Gate Logs"
        breadcrumb={["Security", "Gate Logs"]}
      />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Logs</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-tertiary" />
              <Input
                placeholder="Search student or room..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date / Time</TableHead>
                <TableHead>Verified By</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{log.student}</TableCell>
                  <TableCell className="font-mono text-xs text-tertiary">{log.room}</TableCell>
                  <TableCell>
                    <span className={log.type === "Entry" ? "text-success" : "text-warning"}>
                      {log.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-tertiary">{log.datetime}</TableCell>
                  <TableCell className="text-tertiary">{log.verifiedBy}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[log.status]}>{log.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-tertiary">
                    No logs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
