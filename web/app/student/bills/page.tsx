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
import { ExternalLink } from "lucide-react";

const BILL_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  PAID: "success",
  OVERDUE: "danger",
};

const BILLS = [
  { type: "RENT", amount: "$500.00", due: "01 Jul 2026", status: "PENDING" },
  { type: "MESS", amount: "$150.00", due: "15 Jun 2026", status: "PAID" },
  { type: "ELECTRICITY", amount: "$80.00", due: "10 Jun 2026", status: "OVERDUE" },
  { type: "MAINTENANCE", amount: "$40.00", due: "01 Jun 2026", status: "PAID" },
  { type: "MESS", amount: "$150.00", due: "15 May 2026", status: "PAID" },
];

export default function BillsPage() {
  return (
    <>
      <Header
        title="My Bills"
        breadcrumb={["Student", "Bills"]}
      />

      <Card>
        <CardHeader>
          <CardTitle>All Bills</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {BILLS.map((bill, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{bill.type}</TableCell>
                  <TableCell className="font-mono">{bill.amount}</TableCell>
                  <TableCell>{bill.due}</TableCell>
                  <TableCell>
                    <Badge variant={BILL_STATUS_VARIANT[bill.status]}>{bill.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {bill.status !== "PAID" ? (
                      <Button size="sm" variant="primary">
                        Pay Now
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    ) : (
                      <span className="text-xs text-tertiary">Paid</span>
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
