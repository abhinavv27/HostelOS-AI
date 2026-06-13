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
  CHECKED_IN: "neutral",
  CHECKED_OUT: "neutral",
  CANCELLED: "danger",
};

const VISITORS = [
  { name: "Amit Verma", student: "Rahul Sharma", phone: "+91 98765 43210", purpose: "Family visit", date: "20 Jun 2026", status: "PENDING" },
  { name: "Sunita Patel", student: "Priya Patel", phone: "+91 87654 32109", purpose: "Personal", date: "18 Jun 2026", status: "APPROVED" },
  { name: "Rohit Singh", student: "Arjun Singh", phone: "+91 76543 21098", purpose: "Friend", date: "16 Jun 2026", status: "PENDING" },
  { name: "Neha Gupta", student: "Sneha Gupta", phone: "+91 65432 10987", purpose: "Family visit", date: "25 Jun 2026", status: "CANCELLED" },
  { name: "Rajesh Reddy", student: "Vikram Reddy", phone: "+91 54321 09876", purpose: "Delivery", date: "15 Jun 2026", status: "CHECKED_IN" },
  { name: "Kavita Iyer", student: "Ananya Iyer", phone: "+91 43210 98765", purpose: "Personal", date: "30 Jun 2026", status: "PENDING" },
];

export default function WardenVisitorsPage() {
  return (
    <>
      <Header
        title="Visitor Requests"
        breadcrumb={["Warden", "Visitors"]}
      />

      <Card>
        <CardHeader>
          <CardTitle>All Visitor Requests</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Visitor</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {VISITORS.map((v, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{v.name}</TableCell>
                  <TableCell>{v.student}</TableCell>
                  <TableCell className="font-mono text-xs text-tertiary">{v.phone}</TableCell>
                  <TableCell>{v.purpose}</TableCell>
                  <TableCell>{v.date}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[v.status]}>{v.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {v.status === "PENDING" ? (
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
