"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { CalendarCheck, FileText, Users, ArrowRight, RefreshCw, AlertCircle } from "lucide-react";
import { Button38 } from "@/components/ui";

type AnalyticsLeaves = { total: number; byStatus: Record<string, number>; activeLeaves: number };
type AnalyticsComplaints = { total: number; byStatus: Record<string, number>; byPriority: Record<string, number>; byCategory: Record<string, number> };
type AnalyticsVisitors = { total: number; byStatus: Record<string, number>; todayVisitors: number };

const QUICK_ACTIONS = [
  { label: "Review Leaves", href: "/warden/leaves", icon: CalendarCheck },
  { label: "Manage Complaints", href: "/warden/complaints", icon: FileText },
  { label: "Approve Visitors", href: "/warden/visitors", icon: Users },
];

export default function WardenDashboard() {
  const { user } = useUser();
  const [leaves, setLeaves] = useState<AnalyticsLeaves | null>(null);
  const [complaints, setComplaints] = useState<AnalyticsComplaints | null>(null);
  const [visitors, setVisitors] = useState<AnalyticsVisitors | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const [leavesRes, complaintsRes, visitorsRes] = await Promise.all([
        fetch("/api/analytics/leaves"),
        fetch("/api/analytics/complaints"),
        fetch("/api/analytics/visitors"),
      ]);
      if (!leavesRes.ok || !complaintsRes.ok || !visitorsRes.ok) throw new Error("Failed to fetch analytics");
      setLeaves(await leavesRes.json());
      setComplaints(await complaintsRes.json());
      setVisitors(await visitorsRes.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  const pendingLeaves = leaves?.byStatus?.PENDING ?? 0;
  const activeComplaints = (complaints?.byStatus?.PENDING ?? 0) + (complaints?.byStatus?.IN_PROGRESS ?? 0);
  const pendingVisitors = visitors?.byStatus?.PENDING ?? 0;

  const KPI_ITEMS = [
    { label: "Pending Leaves", value: pendingLeaves, icon: CalendarCheck },
    { label: "Active Complaints", value: activeComplaints, icon: FileText },
    { label: "Pending Visitors", value: pendingVisitors, icon: Users },
  ];

  return (
    <>
      <Header
        title={`Welcome, ${user?.firstName || "Warden"}`}
        breadcrumb={["Warden", "Dashboard"]}
        actions={<Button38 />}
      />

      {error ? (
        <Card className="mb-6">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-8">
            <AlertCircle className="h-8 w-8 text-danger" />
            <p className="text-sm text-secondary">{error}</p>
            <Button variant="secondary" size="sm" onClick={fetchData}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {KPI_ITEMS.map((kpi) => {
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
                    <Skeleton className="h-7 w-16" />
                  ) : (
                    <div className="space-y-1">
                      <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
                      <p className="text-[10px] text-tertiary">
                        {kpi.label === "Pending Leaves" && "Leaves awaiting your approval"}
                        {kpi.label === "Active Complaints" && "Active reports requiring action"}
                        {kpi.label === "Pending Visitors" && "Awaiting gate security checks"}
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.href}
                  href={action.href}
                  className="flex items-center justify-between rounded-lg border border-border bg-surface p-4 hover:border-accent/20 hover:bg-elevated/40 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-tertiary group-hover:text-primary transition-colors duration-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-primary">{action.label}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-tertiary group-hover:text-accent transition-colors" />
                </a>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
