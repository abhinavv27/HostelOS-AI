"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, UserPlus, QrCode } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  CHECKED_IN: "neutral",
  CHECKED_OUT: "neutral",
  CANCELLED: "danger",
};

const VISITS = [
  { id: "VST-001", student: "Rahul Sharma", date: "20 Jun 2026", purpose: "Family visit", status: "APPROVED", phone: "+91 98765 43210", room: "A-101" },
  { id: "VST-002", student: "Arjun Singh", date: "15 Jun 2026", purpose: "Friend visit", status: "PENDING", phone: "+91 98765 43210", room: "A-305" },
  { id: "VST-003", student: "Priya Patel", date: "10 Jun 2026", purpose: "Personal", status: "CHECKED_OUT", phone: "+91 98765 43210", room: "B-204" },
  { id: "VST-004", student: "Sneha Gupta", date: "05 Jun 2026", purpose: "Family visit", status: "CANCELLED", phone: "+91 98765 43210", room: "C-112" },
];

export default function GuestStatusPage() {
  return (
    <>
      <Header
        title="Visit Status"
        breadcrumb={["Guest", "Status"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {VISITS.map((visit) => (
          <Card key={visit.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-medium text-primary">{visit.student}</p>
                  <p className="text-xs text-tertiary font-mono mt-0.5">{visit.id}</p>
                </div>
                <Badge variant={STATUS_VARIANT[visit.status]}>{visit.status}</Badge>
              </div>
              <div className="space-y-1.5 text-xs text-tertiary mb-3">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3" />
                  {visit.date}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {visit.purpose}
                </p>
                <p className="flex items-center gap-1.5">
                  <UserPlus className="h-3 w-3" />
                  Room {visit.room} · {visit.phone}
                </p>
              </div>
              {visit.status === "APPROVED" && (
                <div className="rounded-lg bg-surface border border-border p-3">
                  <div className="flex flex-col items-center gap-2">
                    <div className="grid grid-cols-5 gap-0.5">
                      {[1,1,1,1,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,1,1,1,1].map((v, j) => (
                        <div key={j} className={`w-3 h-3 rounded-sm ${v ? "bg-primary" : "bg-transparent"}`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-tertiary flex items-center gap-1">
                      <QrCode className="h-3 w-3" />
                      QR Pass
                    </span>
                  </div>
                </div>
              )}
              {visit.status === "CANCELLED" && (
                <p className="text-xs text-tertiary text-center py-2">
                  This visit was cancelled
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
