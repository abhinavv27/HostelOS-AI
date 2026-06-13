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
import { RefreshCw, AlertCircle, Check, X } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
};

type LeaveRequest = {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  createdAt: string;
  userId: string;
  user: { id: string; name: string; student: { roomId: string } | null };
  approvedBy: { name: string } | null;
  gatePasses: { qrToken: string; status: string }[];
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function WardenLeavesPage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actioning, setActioning] = useState<string | null>(null);

  async function fetchLeaves() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/leave-requests");
      if (!res.ok) throw new Error("Failed to fetch leave requests");
      setLeaves(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchLeaves(); }, []);

  async function handleAction(id: string, action: "approve" | "reject") {
    setActioning(id);
    try {
      const res = await fetch(`/api/leave-requests/${id}/${action}`, { method: "POST" });
      if (!res.ok) throw new Error(`Failed to ${action}`);
      await fetchLeaves();
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to ${action}`);
    } finally {
      setActioning(null);
    }
  }

  return (
    <>
      <Header
        title="Leave Requests"
        breadcrumb={["Warden", "Leaves"]}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Pending & Recent Requests</CardTitle>
          <Button variant="secondary" size="sm" onClick={fetchLeaves} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="flex flex-col items-center justify-center gap-3 py-8 px-4">
              <AlertCircle className="h-8 w-8 text-danger" />
              <p className="text-sm text-secondary">{error}</p>
              <Button variant="secondary" size="sm" onClick={fetchLeaves}>Retry</Button>
            </div>
          ) : loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : leaves.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8">
              <p className="text-sm text-secondary">No leave requests yet.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaves.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium text-primary">{req.user.name}</TableCell>
                    <TableCell className="font-mono text-xs text-tertiary">{req.user.student?.roomId ?? "-"}</TableCell>
                    <TableCell className="text-primary max-w-[200px] truncate">{req.reason}</TableCell>
                    <TableCell>{formatDate(req.startDate)}</TableCell>
                    <TableCell>{formatDate(req.endDate)}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[req.status]}>{req.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {req.status === "PENDING" ? (
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="primary"
                            className="bg-success/10 text-success hover:bg-success/20"
                            onClick={() => handleAction(req.id, "approve")}
                            disabled={actioning === req.id}
                          >
                            {actioning === req.id ? (
                              <RefreshCw className="h-3 w-3 animate-spin" />
                            ) : (
                              <Check className="h-3 w-3 mr-1" />
                            )}
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleAction(req.id, "reject")}
                            disabled={actioning === req.id}
                          >
                            {actioning === req.id ? (
                              <RefreshCw className="h-3 w-3 animate-spin" />
                            ) : (
                              <X className="h-3 w-3 mr-1" />
                            )}
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-tertiary">—</span>
                      )}
                    </TableCell>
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
