"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Sparkles, AlertCircle, FileX } from "lucide-react";

interface AiInsight {
  type: string;
  title: string;
  content: string;
  severity: string;
}

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  aiInsightId: string | null;
  aiInsight: AiInsight | null;
  imageUrl: string | null;
  createdAt: string;
  user: { name: string; email: string };
}

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  IN_PROGRESS: "neutral",
  RESOLVED: "success",
  REJECTED: "danger",
};

const PRIORITY_BADGE: Record<string, { label: string; variant: "success" | "warning" | "danger" | "neutral" }> = {
  LOW: { label: "Low", variant: "neutral" },
  MEDIUM: { label: "Medium", variant: "warning" },
  HIGH: { label: "High", variant: "danger" },
  CRITICAL: { label: "Critical", variant: "danger" },
};

const AI_SEVERITY_BADGE: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  LOW: "neutral",
  MEDIUM: "warning",
  HIGH: "danger",
  CRITICAL: "danger",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function ComplaintsPage() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/complaints")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setComplaints)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header
        title="My Complaints"
        breadcrumb={["Student", "Complaints"]}
        actions={
          <Button onClick={() => router.push("/student/complaints/new")}>New Complaint</Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>AI Insight</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[1, 2, 3].map((i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-16">
              <AlertCircle className="h-12 w-12 text-danger mb-4" />
              <p className="text-lg font-medium text-primary mb-1">Failed to load complaints</p>
              <p className="text-sm text-tertiary">Please try again later.</p>
            </div>
          ) : complaints.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <FileX className="h-12 w-12 text-tertiary mb-4" />
              <p className="text-lg font-medium text-primary mb-1">No complaints yet</p>
              <p className="text-sm text-tertiary">Submit your first complaint to see it here.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>AI Insight</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell className="font-mono text-xs text-tertiary">
                      {complaint.id.slice(0, 8)}
                    </TableCell>
                    <TableCell className="font-medium text-primary">{complaint.title}</TableCell>
                    <TableCell>{complaint.category}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[complaint.status]}>
                        {complaint.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-secondary">{complaint.priority}</span>
                    </TableCell>
                    <TableCell>
                      {complaint.aiInsight ? (
                        <Badge variant={AI_SEVERITY_BADGE[complaint.aiInsight.severity] || "neutral"}>
                          <Sparkles className="h-3 w-3 mr-1" />
                          {complaint.aiInsight.severity}
                        </Badge>
                      ) : (
                        <span className="text-xs text-tertiary">\u2014</span>
                      )}
                    </TableCell>
                    <TableCell className="text-tertiary">{formatDate(complaint.createdAt)}</TableCell>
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
