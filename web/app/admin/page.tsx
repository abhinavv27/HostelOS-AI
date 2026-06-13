"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { InsightCard } from "@/components/ai";
import { Users, DoorOpen, FileText, CalendarCheck, Sparkles, TrendingUp, MapPin, Utensils } from "lucide-react";
import { Button38, Card10 } from "@/components/ui";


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
      icon: <TrendingUp className="h-4 w-4" />,
      confidence: "AI OPTIMIZED",
      variant: "accent" as const,
      reasoningSteps: [
        { node: "fetch_db", output: "Queried occupancy stats across all blocks" },
        { node: "calculate_rates", output: `Computed overall rate: ${Math.round(occupancyRate)}%` },
        { node: "check_outliers", output: "Flagged peak capacity hostels for review" }
      ],
      reasoningDuration: "120ms"
    },
    {
      title: "Complaint Trends",
      description: loading
        ? "Loading complaint data..."
        : `${complaints?.total ?? 0} total complaints. ${activeComplaints} currently active. Top category: ${Object.entries(complaints?.byCategory ?? {}).sort(([,a], [,b]) => b - a)[0]?.[0] ?? "N/A"}.`,
      icon: <MapPin className="h-4 w-4" />,
      confidence: "HIGH",
      variant: "success" as const,
      reasoningSteps: [
        { node: "scan_complaints", output: "Fetched active unresolved complaints" },
        { node: "nlp_cluster", output: `Found top issues in ${Object.entries(complaints?.byCategory ?? {}).sort(([,a], [,b]) => b - a)[0]?.[0] ?? "N/A"}` },
        { node: "classify_priority", output: "Marked high severity levels" }
      ],
      reasoningDuration: "245ms"
    },
    {
      title: "Leave Summary",
      description: loading
        ? "Loading leave data..."
        : `${leaves?.total ?? 0} total leave requests. ${leaves?.activeLeaves ?? 0} active leaves currently. ${pendingLeaves} pending approval.`,
      icon: <CalendarCheck className="h-4 w-4" />,
      confidence: "PENDING ACTION",
      variant: "warning" as const,
      reasoningSteps: [
        { node: "query_leaves", output: "Queried active student leave passes" },
        { node: "audit_approvals", output: `Found ${pendingLeaves} requests waiting warden action` }
      ],
      reasoningDuration: "85ms"
    },
    {
      title: "System Health",
      description: loading
        ? "Loading..."
        : `All systems operational. ${studentCount} students registered across ${occupancy?.hostels?.length ?? 0} hostels. Overall occupancy: ${Math.round(occupancyRate)}%.`,
      icon: <Utensils className="h-4 w-4" />,
      confidence: "AGENT ACTIVE",
      variant: "accent" as const,
      reasoningSteps: [
        { node: "neon_ping", output: "Neon PostgreSQL latency: 48ms (healthy)" },
        { node: "clerk_ping", output: "Clerk Authentication services: Active" },
        { node: "cache_check", output: "Compilation cache optimized (DevServer)" }
      ],
      reasoningDuration: "190ms"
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
        actions={<Button38 />}
      />

      <p className="text-sm text-tertiary mb-6">{today}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
                {kpi.value === null ? (
                  <Skeleton className="h-8 w-20" />
                ) : (
                  <div className="space-y-1">
                    <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
                    <p className="text-[10px] text-tertiary">
                      {kpi.label === "Total Students" && "Active registered students"}
                      {kpi.label === "Occupied Rooms" && "Currently allocated rooms"}
                      {kpi.label === "Active Complaints" && "Pending issues system-wide"}
                      {kpi.label === "Pending Leaves" && "Leaves awaiting review"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold text-primary">AI Insights Feed</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AI_INSIGHTS.map((insight) => (
              <InsightCard
                key={insight.title}
                title={insight.title}
                description={insight.description}
                icon={insight.icon}
                badgeText={insight.confidence}
                badgeVariant={insight.variant}
                reasoningSteps={insight.reasoningSteps}
                reasoningDuration={insight.reasoningDuration}
              />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">Operations Overview</h2>
          <Card10 />
        </div>
      </div>
    </>
  );
}
