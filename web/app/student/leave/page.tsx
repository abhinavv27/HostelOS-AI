"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const LEAVE_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
  CANCELLED: "neutral",
};

const LEAVE_REQUESTS = [
  { type: "Vacation", from: "20 Jun 2026", to: "22 Jun 2026", status: "APPROVED", reason: "Going home for the weekend" },
  { type: "Medical", from: "15 Jun 2026", to: "16 Jun 2026", status: "PENDING", reason: "Doctor's appointment" },
  { type: "Emergency", from: "01 Jun 2026", to: "03 Jun 2026", status: "REJECTED", reason: "Family function" },
  { type: "Vacation", from: "10 May 2026", to: "12 May 2026", status: "APPROVED", reason: "Short trip with friends" },
  { type: "Medical", from: "25 Apr 2026", to: "25 Apr 2026", status: "CANCELLED", reason: "Health checkup" },
];

export default function LeavePage() {
  const router = useRouter();

  return (
    <>
      <Header
        title="Leave Requests"
        breadcrumb={["Student", "Leave"]}
        actions={
          <Button onClick={() => router.push("/student/leave/new")}>Apply for Leave</Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>All Requests</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {LEAVE_REQUESTS.map((leave, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-primary">{leave.type}</TableCell>
                  <TableCell>{leave.from}</TableCell>
                  <TableCell>{leave.to}</TableCell>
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
        </CardContent>
      </Card>
    </>
  );
}
