"use client";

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

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
};

const LEAVE_REQUESTS = [
  { student: "Rahul Sharma", room: "A-101", type: "Vacation", from: "20 Jun 2026", to: "22 Jun 2026", status: "PENDING" },
  { student: "Priya Patel", room: "B-204", type: "Medical", from: "18 Jun 2026", to: "19 Jun 2026", status: "PENDING" },
  { student: "Arjun Singh", room: "A-305", type: "Emergency", from: "16 Jun 2026", to: "17 Jun 2026", status: "APPROVED" },
  { student: "Sneha Gupta", room: "C-112", type: "Vacation", from: "25 Jun 2026", to: "28 Jun 2026", status: "PENDING" },
  { student: "Vikram Reddy", room: "B-408", type: "Medical", from: "15 Jun 2026", to: "15 Jun 2026", status: "REJECTED" },
  { student: "Ananya Iyer", room: "A-209", type: "Vacation", from: "30 Jun 2026", to: "02 Jul 2026", status: "PENDING" },
];

export default function WardenLeavesPage() {
  return (
    <>
      <Header
        title="Leave Requests"
        breadcrumb={["Warden", "Leaves"]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Pending & Recent Requests</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {LEAVE_REQUESTS.map((req, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{req.student}</TableCell>
                  <TableCell className="font-mono text-xs text-tertiary">{req.room}</TableCell>
                  <TableCell>{req.type}</TableCell>
                  <TableCell>{req.from}</TableCell>
                  <TableCell>{req.to}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[req.status]}>{req.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {req.status === "PENDING" ? (
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="primary" className="bg-success/10 text-success hover:bg-success/20">
                          Approve
                        </Button>
                        <Button size="sm" variant="danger">
                          Reject
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-tertiary">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
