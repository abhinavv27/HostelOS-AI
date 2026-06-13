"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, DoorOpen, FileText, CalendarCheck, Sparkles, TrendingUp, MapPin, Utensils } from "lucide-react";

interface OccupancyData {
  overall: { totalCapacity: number; totalOccupied: number; occupancyRate: number };
  hostels: { hostelName: string; totalRooms: number; totalCapacity: number; totalOccupied: number; occupancyRate: number }[];
}

interface ComplaintsAnalytics {
  total: number;
  byStatus: Record<string, number>;
  byPriority: Record<string, number>;
  byCategory: Record<string, number>;
}

interface LeavesAnalytics {
  total: number;
  byStatus: Record<string, number>;
  activeLeaves: number;
}

export default function AdminDashboard() {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [studentCount, setStudentCount] = useState(0);
  const [occupancy, setOccupancy] = useState<OccupancyData | null>(null);
  const [complaints, setComplaints] = useState<ComplaintsAnalytics | null>(null);
  const [leaves, setLeaves] = useState<LeavesAnalytics | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [studentsRes, occupancyRes, complaintsRes, leavesRes] = await Promise.all([
          fetch("/api/students"),
          fetch("/api/analytics/occupancy"),
          fetch("/api/analytics/complaints"),
          fetch("/api/analytics/leaves"),
        ]);
        const students = await studentsRes.json();
        const occupancyData = await occupancyRes.json();
        const complaintsData = await complaintsRes.json();
        const leavesData = await leavesRes.json();
        setStudentCount(Array.isArray(students) ? students.length : 0);
        setOccupancy(occupancyData);
        setComplaints(complaintsData);
        setLeaves(leavesData);
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const pendingLeaves = leaves?.byStatus?.PENDING ?? 0;
  const activeComplaints = (complaints?.byStatus?.PENDING ?? 0) + (complaints?.byStatus?.IN_PROGRESS ?? 0);
  const totalOccupied = occupancy?.overall?.totalOccupied ?? 0;
  const occupancyRate = occupancy?.overall?.occupancyRate ?? 0;

  const KPI_DATA = [
    { label: "Total Students", value: loading ? null : String(studentCount), icon: Users },
    { label: "Occupied Rooms", value: loading ? null : String(totalOccupied), icon: DoorOpen },
    { label: "Active Complaints", value: loading ? null : String(activeComplaints), icon: FileText },
    { label: "Pending Leaves", value: loading ? null : String(pendingLeaves), icon: CalendarCheck },
  ];

  const AI_INSIGHTS = [
    {
      title: "Occupancy Trending Up",
      description: loading
        ? "Loading occupancy data..."
        : `Bed occupancy is at ${Math.round(occupancyRate)}% across all hostels. ${occupancy?.hostels?.length ? `${occupancy.hostels.reduce((max, h) => h.occupancyRate > max.occupancyRate ? h : max, occupancy.hostels[0]).hostelName} is at ${Math.round(occupancy.hostels.reduce((max, h) => h.occupancyRate > max.occupancyRate ? h : max, occupancy.hostels[0]).occupancyRate)}% capacity — consider reviewing allocation.` : ""}`,
      icon: TrendingUp,
      confidence: "HIGH",
      variant: "success" as const,
    },
    {
      title: "Complaint Trends",
      description: loading
        ? "Loading complaint data..."
        : `${complaints?.total ?? 0} total complaints. ${activeComplaints} currently active. Top category: ${Object.entries(complaints?.byCategory ?? {}).sort(([,a], [,b]) => b - a)[0]?.[0] ?? "N/A"}.`,
      icon: MapPin,
      confidence: "HIGH",
      variant: "success" as const,
    },
    {
      title: "Leave Summary",
      description: loading
        ? "Loading leave data..."
        : `${leaves?.total ?? 0} total leave requests. ${leaves?.activeLeaves ?? 0} active leaves currently. ${pendingLeaves} pending approval.`,
      icon: CalendarCheck,
      confidence: "MEDIUM",
      variant: "warning" as const,
    },
    {
      title: "System Health",
      description: loading
        ? "Loading..."
        : `All systems operational. ${studentCount} students registered across ${occupancy?.hostels?.length ?? 0} hostels. Overall occupancy: ${Math.round(occupancyRate)}%.`,
      icon: Utensils,
      confidence: "MEDIUM",
      variant: "warning" as const,
    },
  ];

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <Header
        title={`Welcome back, ${user?.firstName || "Admin"}`}
        breadcrumb={["Admin", "Dashboard"]}
      />

      <p className="text-sm text-tertiary mb-6">{today}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {KPI_DATA.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin/10">
                    <Icon className="h-4 w-4 text-admin" />
                  </div>
                  <span className="text-xs text-secondary">{kpi.label}</span>
                </div>
                {kpi.value === null ? (
                  <Skeleton className="h-8 w-20" />
                ) : (
                  <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-admin" />
          <h2 className="text-lg font-semibold text-primary">AI Insights Feed</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AI_INSIGHTS.map((insight) => {
            const Icon = insight.icon;
            return (
              <Card key={insight.title} className="relative">
                <div className="absolute top-4 right-4">
                  <Sparkles className="h-4 w-4 text-admin/60" />
                </div>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin/10 shrink-0">
                      <Icon className="h-4 w-4 text-admin" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <CardTitle className="text-sm">{insight.title}</CardTitle>
                        <Badge variant={insight.variant}>{insight.confidence}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-secondary leading-relaxed">
                    {insight.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
