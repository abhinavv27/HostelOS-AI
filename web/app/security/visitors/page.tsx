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
  { visitor: "Amit Verma", student: "Rahul Sharma", phone: "+91 98765 43210", purpose: "Family visit", checkIn: "—", checkOut: "—", status: "PENDING" },
  { visitor: "Sunita Patel", student: "Priya Patel", phone: "+91 87654 32109", purpose: "Personal", checkIn: "—", checkOut: "—", status: "APPROVED" },
  { visitor: "Rohit Singh", student: "Arjun Singh", phone: "+91 76543 21098", purpose: "Friend", checkIn: "13 Jun, 2:00 PM", checkOut: "13 Jun, 4:30 PM", status: "CHECKED_OUT" },
  { visitor: "Neha Gupta", student: "Sneha Gupta", phone: "+91 65432 10987", purpose: "Family visit", checkIn: "12 Jun, 10:00 AM", checkOut: "—", status: "CHECKED_IN" },
  { visitor: "Rajesh Reddy", student: "Vikram Reddy", phone: "+91 54321 09876", purpose: "Delivery", checkIn: "—", checkOut: "—", status: "APPROVED" },
];

export default function SecurityVisitorsPage() {
  return (
    <>
      <Header
        title="Visitors"
        breadcrumb={["Security", "Visitors"]}
      />

      <Card>
        <CardHeader>
          <CardTitle>All Visitors</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Visitor</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {VISITORS.map((v, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{v.visitor}</TableCell>
                  <TableCell>{v.student}</TableCell>
                  <TableCell className="font-mono text-xs text-tertiary">{v.phone}</TableCell>
                  <TableCell>{v.purpose}</TableCell>
                  <TableCell className="text-tertiary">{v.checkIn}</TableCell>
                  <TableCell className="text-tertiary">{v.checkOut}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[v.status]}>{v.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {v.status === "PENDING" || v.status === "APPROVED" ? (
                      <Button size="sm" variant="primary" className="bg-success/10 text-success hover:bg-success/20">
                        Check-in
                      </Button>
                    ) : v.status === "CHECKED_IN" ? (
                      <Button size="sm" variant="secondary">
                        Check-out
                      </Button>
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
