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
import { Calendar, AlertCircle } from "lucide-react";

interface LeaveRequest {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  createdAt: string;
  user: { name: string };
  approvedBy: { name: string } | null;
  gatePasses: { qrToken: string; status: string }[];
}

const LEAVE_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
  CANCELLED: "neutral",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function LeavePage() {
  const router = useRouter();
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/leave-requests")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setLeaves)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header
        title="Leave Requests"
        breadcrumb={["Student", "Leave"]}
        actions={
          <Button onClick={() => router.push("/student/leave/new")}>Apply for Leave</Button>
        }
      />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-primary">All Requests</h2>

        {loading ? (
          <Card className="p-0 border-none bg-transparent shadow-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[1, 2, 3].map((i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : error ? (
          <Card className="flex flex-col items-center justify-center py-16">
            <AlertCircle className="h-12 w-12 text-danger mb-4" />
            <p className="text-lg font-medium text-primary mb-1">Failed to load leave requests</p>
            <p className="text-sm text-tertiary">Please try again later.</p>
          </Card>
        ) : leaves.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-16">
            <Calendar className="h-12 w-12 text-tertiary mb-4" />
            <p className="text-lg font-medium text-primary mb-1">No leave requests yet</p>
            <p className="text-sm text-tertiary">Apply for your first leave to see it here.</p>
          </Card>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>{formatDate(leave.startDate)}</TableCell>
                  <TableCell>{formatDate(leave.endDate)}</TableCell>
                  <TableCell>
                    <Badge variant={LEAVE_STATUS_VARIANT[leave.status]}>{leave.status}</Badge>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate text-tertiary">
                    {leave.reason}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}
