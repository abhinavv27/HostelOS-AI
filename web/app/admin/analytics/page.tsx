"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const occupancyData = [
  { month: "Jan", occupancy: 75 },
  { month: "Feb", occupancy: 78 },
  { month: "Mar", occupancy: 82 },
  { month: "Apr", occupancy: 85 },
  { month: "May", occupancy: 88 },
  { month: "Jun", occupancy: 92 },
];

const categoryData = [
  { category: "Electrical", count: 42 },
  { category: "Plumbing", count: 28 },
  { category: "Cleaning", count: 35 },
  { category: "Furniture", count: 15 },
  { category: "Noise", count: 22 },
  { category: "Security", count: 8 },
];

const STATS = [
  { label: "Leave Requests This Month", value: "47" },
  { label: "Approved", value: "32" },
  { label: "Rejected", value: "10" },
  { label: "Pending", value: "5" },
];

const VISITOR_STATS = [
  { label: "Total Visitors This Month", value: "213" },
  { label: "Checked In", value: "186" },
  { label: "Pending Approval", value: "27" },
];

export default function AdminAnalytics() {
  return (
    <>
      <Header
        title="Analytics"
        breadcrumb={["Admin", "Analytics"]}
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Occupancy Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={occupancyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                  <YAxis stroke="#71717a" fontSize={12} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip
                    contentStyle={{
                      background: "#18181b",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    labelStyle={{ color: "#fafafa" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="occupancy"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={{ fill: "#f59e0b", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Complaints by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis type="number" stroke="#71717a" fontSize={12} />
                  <YAxis dataKey="category" type="category" stroke="#71717a" fontSize={12} width={80} />
                  <Tooltip
                    contentStyle={{
                      background: "#18181b",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    labelStyle={{ color: "#fafafa" }}
                  />
                  <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Leave Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-primary">{stat.value}</p>
                  <p className="text-xs text-secondary mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Visitor Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4">
              {VISITOR_STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-sm text-secondary">{stat.label}</span>
                  <span className="text-lg font-semibold text-primary">{stat.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
