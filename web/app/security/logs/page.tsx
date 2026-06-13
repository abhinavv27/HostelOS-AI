"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";

interface GateLog {
  id: string;
  student: string;
  room: string;
  type: string;
  action: string;
  decision: string;
  datetime: string;
  verifiedBy: string;
}

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ALLOWED: "success",
  DENIED: "danger",
};

export default function SecurityLogsPage() {
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState<GateLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/gate-logs")
      .then((r) => r.json())
      .then(setLogs)
      .finally(() => setLoading(false));
  }, []);

  const filtered = logs.filter(
    (log) =>
      log.student.toLowerCase().includes(search.toLowerCase()) ||
      log.room.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header title="Gate Logs" breadcrumb={["Security", "Gate Logs"]} />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Logs</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-tertiary" />
              <Input
                placeholder="Search student or room..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date / Time</TableHead>
                <TableHead>Verified By</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : filtered.length > 0 ? (
                filtered.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium text-primary">{log.student}</TableCell>
                    <TableCell className="font-mono text-xs text-tertiary">{log.room}</TableCell>
                    <TableCell>
                      <span className={log.type === "Entry" ? "text-success" : "text-warning"}>
                        {log.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-tertiary">
                      {new Date(log.datetime).toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-tertiary">{log.verifiedBy}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[log.decision] || "neutral"}>
                        {log.decision}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-tertiary">
                    No logs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
