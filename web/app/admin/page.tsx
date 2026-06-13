"use client";

import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, DoorOpen, FileText, CalendarCheck, Sparkles, TrendingUp, MapPin, Utensils } from "lucide-react";

const KPI_DATA = [
  { label: "Total Students", value: "1,247", icon: Users },
  { label: "Occupied Rooms", value: "312", icon: DoorOpen },
  { label: "Active Complaints", value: "18", icon: FileText },
  { label: "Pending Leaves", value: "9", icon: CalendarCheck },
];

const AI_INSIGHTS = [
  {
    title: "Occupancy Trending Up",
    description: "Bed occupancy has increased 8% this month (92% vs 84% last month). Block C is now at 97% capacity — consider reviewing allocation.",
    icon: TrendingUp,
    confidence: "HIGH",
    variant: "success" as const,
  },
  {
    title: "Complaint Hotspot: Block B Floor 2",
    description: "6 electrical complaints from Block B Floor 2 in the last 7 days. This may indicate a wiring issue — recommend inspection.",
    icon: MapPin,
    confidence: "HIGH",
    variant: "success" as const,
  },
  {
    title: "Weekend Leave Surge Detected",
    description: "Leave requests are up 40% on Fridays. Most are marked as 'Weekend Home'. Consider adjusting warden coverage on Fri-Sun.",
    icon: CalendarCheck,
    confidence: "MEDIUM",
    variant: "warning" as const,
  },
  {
    title: "Mess Satisfaction Improving",
    description: "Average mess rating climbed from 3.2 to 3.8 this month. Dinner quality scores highest — lunch feedback still room for improvement.",
    icon: Utensils,
    confidence: "MEDIUM",
    variant: "warning" as const,
  },
];

export default function AdminDashboard() {
  const { user } = useUser();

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
                <p className="text-2xl font-semibold text-primary">{kpi.value}</p>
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
