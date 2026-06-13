"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, Calendar, Receipt, Utensils, Plus, AlertCircle } from "lucide-react";
import { Button38 } from "@/components/ui";

interface ComplaintsAnalytics {
  total: number;
  byStatus: Record<string, number>;
  byPriority: Record<string, number>;
  byCategory: Record<string, number>;
}

interface LeaveRequest {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
}

interface Bill {
  id: string;
  amount: number;
  status: string;
}

const QUICK_ACTIONS = [
  { label: "New Complaint", href: "/student/complaints/new", icon: Plus },
  { label: "Apply Leave", href: "/student/leave/new", icon: Calendar },
  { label: "View Bills", href: "/student/bills", icon: Receipt },
  { label: "Mess Feedback", href: "/student/mess-feedback", icon: Utensils },
];

export default function StudentDashboard() {
  const { user } = useUser();
  const [analytics, setAnalytics] = useState<ComplaintsAnalytics | null>(null);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/analytics/complaints").then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch("/api/leave-requests").then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch("/api/bills").then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
    ])
      .then(([a, l, b]) => {
        setAnalytics(a);
        setLeaves(l);
        setBills(b);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const activeComplaints = analytics
    ? analytics.total - (analytics.byStatus.RESOLVED || 0) - (analytics.byStatus.REJECTED || 0)
    : 0;

  const upcomingLeave = leaves
    .filter((l) => l.status === "APPROVED")
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())[0];

  const upcomingLeaveLabel = upcomingLeave
    ? new Date(upcomingLeave.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
    + "\u2013" +
    new Date(upcomingLeave.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
    : "None";

  const pendingBills = bills
    .filter((b) => b.status === "PENDING" || b.status === "OVERDUE")
    .reduce((sum, b) => sum + b.amount, 0);

  const KPI_DATA = [
    { label: "Active Complaints", value: loading ? "" : String(activeComplaints), icon: FileText },
    { label: "Upcoming Leave", value: loading ? "" : upcomingLeaveLabel, icon: Calendar },
    { label: "Pending Bills", value: loading ? "" : "\u20B9" + pendingBills.toFixed(2), icon: Receipt },
    { label: "Next Mess", value: loading ? "" : "Dinner 7:00 PM", icon: Utensils },
  ];

  return (
    <>
      <Header
        title={`Welcome back, ${user?.firstName || "Student"}`}
        breadcrumb={["Student", "Dashboard"]}
        actions={<Button38 />}
      />

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <AlertCircle className="h-12 w-12 text-danger mb-4" />
            <p className="text-lg font-medium text-primary mb-1">Failed to load dashboard</p>
            <p className="text-sm text-tertiary">Please try again later.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {KPI_DATA.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card
                key={kpi.label}
                className="group relative overflow-hidden transition-all duration-300 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
              >
                {/* Micro-glow effect */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl" />

                <CardContent className="p-4 relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-tertiary group-hover:text-primary transition-colors duration-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-semibold text-secondary">{kpi.label}</span>
                  </div>
                  {loading ? (
                    <Skeleton className="h-7 w-24" />
                  ) : (
                    <div className="space-y-1">
                      <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
                      <p className="text-[10px] text-tertiary">
                        {kpi.label === "Active Complaints" && "Active/pending complaints"}
                        {kpi.label === "Upcoming Leave" && "Scheduled approved leaves"}
                        {kpi.label === "Pending Bills" && "Awaiting online payment"}
                        {kpi.label === "Next Mess" && "Next dining shift time"}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 hover:border-accent/20 hover:bg-elevated/40 transition-all duration-300 group"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-tertiary group-hover:text-primary transition-colors duration-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-primary">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
