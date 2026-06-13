"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparkles, AlertCircle, Inbox } from "lucide-react";

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  aiInsightId: string | null;
  aiInsight: { type: string; title: string; content: string; severity: string } | null;
  createdAt: string;
  user: { id: string; name: string; email: string };
}

const statusVariant: Record<string, "warning" | "neutral" | "success" | "danger"> = {
  PENDING: "warning",
  IN_PROGRESS: "neutral",
  RESOLVED: "success",
  REJECTED: "danger",
};

const priorityVariant: Record<string, "neutral" | "warning" | "danger"> = {
  LOW: "neutral",
  MEDIUM: "warning",
  HIGH: "danger",
  CRITICAL: "danger",
};

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchComplaints() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/complaints");
        if (!res.ok) throw new Error("Failed to fetch complaints");
        const data = await res.json();
        setComplaints(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchComplaints();
  }, []);

  return (
    <>
      <Header
        title="All Complaints"
        breadcrumb={["Admin", "Complaints"]}
      />

      <Card>
        {loading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-24" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-8 w-8 text-danger mb-3" />
            <p className="text-sm text-secondary mb-1">Failed to load complaints</p>
            <p className="text-xs text-tertiary mb-4">{error}</p>
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : complaints.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Inbox className="h-8 w-8 text-tertiary mb-3" />
            <p className="text-sm text-secondary mb-1">No complaints found</p>
            <p className="text-xs text-tertiary">All complaints are resolved. Great job!</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>AI Priority</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium text-primary">{c.user.name}</TableCell>
                  <TableCell>
                    <span className="text-secondary">{c.category}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[c.status] ?? "neutral"}>
                      {c.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-admin/60" />
                      <Badge variant={c.aiInsight ? (priorityVariant[c.aiInsight.severity] ?? "neutral") : "neutral"}>
                        {c.aiInsight?.severity ?? "N/A"}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-tertiary">
                    {new Date(c.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </>
  );
}
