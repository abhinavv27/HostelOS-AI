"use client";

import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarCheck, FileText, Users, ArrowRight } from "lucide-react";

const KPI_DATA = [
  { label: "Pending Leaves", value: "8", icon: CalendarCheck },
  { label: "Active Complaints", value: "12", icon: FileText },
  { label: "Pending Visitors", value: "5", icon: Users },
];

const QUICK_ACTIONS = [
  { label: "Review Leaves", href: "/warden/leaves", icon: CalendarCheck },
  { label: "Manage Complaints", href: "/warden/complaints", icon: FileText },
  { label: "Approve Visitors", href: "/warden/visitors", icon: Users },
];

export default function WardenDashboard() {
  const { user } = useUser();

  return (
    <>
      <Header
        title={`Welcome, ${user?.firstName || "Warden"}`}
        breadcrumb={["Warden", "Dashboard"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {KPI_DATA.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warden/10">
                    <Icon className="h-4 w-4 text-warden" />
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.href}
                  href={action.href}
                  className="flex items-center justify-between rounded-lg border border-border bg-surface p-4 hover:border-border-hover transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warden/10">
                      <Icon className="h-4 w-4 text-warden" />
                    </div>
                    <span className="text-sm font-medium text-primary">{action.label}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-tertiary group-hover:text-warden transition-colors" />
                </a>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
