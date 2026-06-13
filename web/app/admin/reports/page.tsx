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
import { FileText, Download, TrendingUp, Users, DollarSign, AlertTriangle } from "lucide-react";

const REPORTS = [
  { name: "Monthly Occupancy Report", period: "May 2026", generated: "01 Jun 2026", status: "COMPLETED" as const },
  { name: "Complaint Analysis", period: "May 2026", generated: "01 Jun 2026", status: "COMPLETED" as const },
  { name: "Billing Summary", period: "May 2026", generated: "01 Jun 2026", status: "COMPLETED" as const },
  { name: "Leave Trends", period: "Jun 2026", generated: "13 Jun 2026", status: "GENERATING" as const },
];

const statusVariant = {
  COMPLETED: "success" as const,
  GENERATING: "warning" as const,
};

const LAST_REPORT_INSIGHTS = [
  { label: "Avg Occupancy", value: "88.5%", icon: TrendingUp },
  { label: "Active Students", value: "1,247", icon: Users },
  { label: "Revenue Collected", value: "$48,250", icon: DollarSign },
  { label: "Open Complaints", value: "18", icon: AlertTriangle },
];

export default function AdminReports() {
  return (
    <>
      <Header
        title="Reports"
        breadcrumb={["Admin", "Reports"]}
        actions={
          <Button>
            <FileText className="h-4 w-4" />
            Generate Monthly Report
          </Button>
        }
      />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Last Report — May 2026</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {LAST_REPORT_INSIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-lg border border-border bg-elevated p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin/10 shrink-0">
                    <Icon className="h-4 w-4 text-admin" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-primary">{item.value}</p>
                    <p className="text-xs text-tertiary">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Report Name</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Generated</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-16">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {REPORTS.map((report) => (
              <TableRow key={report.name}>
                <TableCell className="font-medium text-primary">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-tertiary" />
                    {report.name}
                  </div>
                </TableCell>
                <TableCell>{report.period}</TableCell>
                <TableCell className="text-tertiary">{report.generated}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[report.status]}>{report.status}</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled={report.status === "GENERATING"}>
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
