"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Clock, AlertTriangle, AlertCircle, Receipt } from "lucide-react";

interface Bill {
  id: string;
  type: string;
  amount: string;
  status: string;
  dueDate: string;
  paidAt: string | null;
  createdAt: string;
  user: { id: string; name: string };
}

const statusVariant: Record<string, "warning" | "success" | "danger" | "neutral"> = {
  PENDING: "warning",
  PAID: "success",
  OVERDUE: "danger",
  CANCELLED: "neutral",
};

export default function AdminBills() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBills() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/bills");
        if (!res.ok) throw new Error("Failed to fetch bills");
        const data = await res.json();
        setBills(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchBills();
  }, []);

  const totalCollected = bills
    .filter((b) => b.status === "PAID")
    .reduce((sum, b) => sum + parseFloat(b.amount || "0"), 0);

  const totalPending = bills
    .filter((b) => b.status === "PENDING")
    .reduce((sum, b) => sum + parseFloat(b.amount || "0"), 0);

  const totalOverdue = bills
    .filter((b) => b.status === "OVERDUE")
    .reduce((sum, b) => sum + parseFloat(b.amount || "0"), 0);

  const SUMMARY = [
    { label: "Total Collected", value: `$${totalCollected.toFixed(2)}`, icon: DollarSign, color: "text-success" },
    { label: "Pending", value: `$${totalPending.toFixed(2)}`, icon: Clock, color: "text-warning" },
    { label: "Overdue", value: `$${totalOverdue.toFixed(2)}`, icon: AlertTriangle, color: "text-danger" },
  ];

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
                {loading ? (
                  <Skeleton className="h-8 w-24" />
                ) : (
                  <p className="text-2xl font-semibold text-primary">{item.value}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        {loading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-16" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-8 w-8 text-danger mb-3" />
            <p className="text-sm text-secondary mb-1">Failed to load bills</p>
            <p className="text-xs text-tertiary mb-4">{error}</p>
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : bills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Receipt className="h-8 w-8 text-tertiary mb-3" />
            <p className="text-sm text-secondary mb-1">No bills found</p>
            <p className="text-xs text-tertiary">Bills will appear here once generated</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Bill Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell className="font-medium text-primary">{bill.user.name}</TableCell>
                  <TableCell>{bill.type}</TableCell>
                  <TableCell>${parseFloat(bill.amount || "0").toFixed(2)}</TableCell>
                  <TableCell className="text-tertiary">
                    {new Date(bill.dueDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[bill.status] ?? "neutral"}>{bill.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </>
  );
}
