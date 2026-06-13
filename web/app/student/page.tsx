"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calendar, Receipt, Utensils, Plus } from "lucide-react";

const KPI_DATA = [
  { label: "Active Complaints", value: "3", icon: FileText },
  { label: "Upcoming Leave", value: "Jun 20–22", icon: Calendar },
  { label: "Pending Bills", value: "$240.00", icon: Receipt },
  { label: "Next Mess", value: "Dinner 7:00 PM", icon: Utensils },
];

const QUICK_ACTIONS = [
  { label: "New Complaint", href: "/student/complaints/new", icon: Plus },
  { label: "Apply Leave", href: "/student/leave/new", icon: Calendar },
  { label: "View Bills", href: "/student/bills", icon: Receipt },
  { label: "Mess Feedback", href: "/student/mess-feedback", icon: Utensils },
];

export default function StudentDashboard() {
  const { user } = useUser();

  return (
    <>
      <Header
        title={`Welcome back, ${user?.firstName || "Student"}`}
        breadcrumb={["Student", "Dashboard"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {KPI_DATA.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-student/10">
                    <Icon className="h-4 w-4 text-student" />
                  </div>
                  <span className="text-xs text-secondary">{kpi.label}</span>
                </div>
                <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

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
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 hover:border-border-hover transition-colors"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-student/10">
                    <Icon className="h-4 w-4 text-student" />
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
