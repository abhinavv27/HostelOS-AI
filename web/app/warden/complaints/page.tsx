"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparkles, RefreshCw, AlertCircle } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  IN_PROGRESS: "neutral",
  RESOLVED: "success",
  REJECTED: "danger",
};

const SEVERITY_COLORS: Record<string, string> = {
  LOW: "bg-accent/10 text-accent",
  MEDIUM: "bg-yellow-500/10 text-yellow-600",
  HIGH: "bg-orange-500/10 text-orange-600",
  CRITICAL: "bg-danger/10 text-danger",
};

type AiInsight = { type: string; title: string; content: string; severity: string } | null;

type Complaint = {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  aiInsightId: string | null;
  aiInsight: AiInsight;
  createdAt: string;
  user: { id: string; name: string; email: string };
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function WardenComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchComplaints() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/complaints");
      if (!res.ok) throw new Error("Failed to fetch complaints");
      setComplaints(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchComplaints(); }, []);

  return (
    <>
      <Header
        title="Block Complaints"
        breadcrumb={["Warden", "Complaints"]}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Complaints</CardTitle>
          <Button variant="secondary" size="sm" onClick={fetchComplaints} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="flex flex-col items-center justify-center gap-3 py-8 px-4">
              <AlertCircle className="h-8 w-8 text-danger" />
              <p className="text-sm text-secondary">{error}</p>
              <Button variant="secondary" size="sm" onClick={fetchComplaints}>Retry</Button>
            </div>
          ) : loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : complaints.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8">
              <p className="text-sm text-secondary">No complaints filed yet.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>AI Insight</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium text-primary">{c.user.name}</TableCell>
                    <TableCell>{c.category}</TableCell>
                    <TableCell className="text-primary max-w-[200px] truncate">{c.title}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[c.status]}>{c.status.replace("_", " ")}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-secondary">{c.priority}</span>
                    </TableCell>
                    <TableCell>
                      {c.aiInsight ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                            SEVERITY_COLORS[c.aiInsight.severity] ?? "bg-accent/10 text-accent"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {c.aiInsight.title}
                        </span>
                      ) : (
                        <span className="text-xs text-tertiary">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-tertiary whitespace-nowrap">{formatDate(c.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
