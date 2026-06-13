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
import { RefreshCw, AlertCircle } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  CHECKED_IN: "neutral",
  CHECKED_OUT: "neutral",
  CANCELLED: "danger",
};

type Visitor = {
  id: string;
  name: string;
  phone: string;
  email: string;
  purpose: string;
  status: string;
  qrToken: string;
  validFrom: string;
  validUntil: string;
  createdAt: string;
  host: { id: string; name: string };
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function WardenVisitorsPage() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchVisitors() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/visitors");
      if (!res.ok) throw new Error("Failed to fetch visitors");
      setVisitors(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchVisitors(); }, []);

  return (
    <>
      <Header
        title="Visitor Requests"
        breadcrumb={["Warden", "Visitors"]}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Visitor Requests</CardTitle>
          <Button variant="secondary" size="sm" onClick={fetchVisitors} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="flex flex-col items-center justify-center gap-3 py-8 px-4">
              <AlertCircle className="h-8 w-8 text-danger" />
              <p className="text-sm text-secondary">{error}</p>
              <Button variant="secondary" size="sm" onClick={fetchVisitors}>Retry</Button>
            </div>
          ) : loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : visitors.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8">
              <p className="text-sm text-secondary">No visitor requests yet.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Visitor</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visitors.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell className="font-medium text-primary">{v.name}</TableCell>
                    <TableCell>{v.host.name}</TableCell>
                    <TableCell className="font-mono text-xs text-tertiary">{v.phone}</TableCell>
                    <TableCell>{v.purpose}</TableCell>
                    <TableCell className="whitespace-nowrap">{formatDate(v.createdAt)}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[v.status]}>{v.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {v.status === "PENDING" ? (
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="primary" className="bg-success/10 text-success hover:bg-success/20">
                            Approve
                          </Button>
                          <Button size="sm" variant="danger">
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
