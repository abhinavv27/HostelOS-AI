"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Clock, AlertTriangle } from "lucide-react";

const SUMMARY = [
  { label: "Total Collected", value: "$48,250", icon: DollarSign, color: "text-success" },
  { label: "Pending", value: "$12,430", icon: Clock, color: "text-warning" },
  { label: "Overdue", value: "$4,180", icon: AlertTriangle, color: "text-danger" },
];

const BILLS = [
  { student: "Rahul Sharma", room: "A-101", type: "RENT", amount: "$400", due: "15 Jun 2026", status: "PAID" as const },
  { student: "Priya Patel", room: "B-204", type: "MESS", amount: "$150", due: "15 Jun 2026", status: "PENDING" as const },
  { student: "Amit Singh", room: "A-305", type: "ELECTRICITY", amount: "$80", due: "10 Jun 2026", status: "OVERDUE" as const },
  { student: "Sneha Reddy", room: "C-102", type: "RENT", amount: "$400", due: "15 Jun 2026", status: "PENDING" as const },
  { student: "Arjun Nair", room: "B-110", type: "MAINTENANCE", amount: "$60", due: "05 Jun 2026", status: "PAID" as const },
  { student: "Meera Joshi", room: "A-208", type: "MESS", amount: "$150", due: "15 Jun 2026", status: "OVERDUE" as const },
];

const statusVariant = {
  PENDING: "warning" as const,
  PAID: "success" as const,
  OVERDUE: "danger" as const,
  CANCELLED: "neutral" as const,
};

export default function AdminBills() {
  return (
    <>
      <Header
        title="Billing Overview"
        breadcrumb={["Admin", "Bills"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {SUMMARY.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin/10">
                    <Icon className={`h-4 w-4 ${item.color}`} />
                  </div>
                  <span className="text-xs text-secondary">{item.label}</span>
                </div>
                <p className="text-2xl font-semibold text-primary">{item.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Bill Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BILLS.map((bill) => (
              <TableRow key={`${bill.student}-${bill.type}`}>
                <TableCell className="font-medium text-primary">{bill.student}</TableCell>
                <TableCell>{bill.room}</TableCell>
                <TableCell>{bill.type}</TableCell>
                <TableCell>{bill.amount}</TableCell>
                <TableCell className="text-tertiary">{bill.due}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[bill.status]}>{bill.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
