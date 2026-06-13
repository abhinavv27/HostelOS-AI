"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { QRCodeSVG } from "qrcode.react";
import { Calendar, Clock, UserPlus, QrCode, AlertCircle } from "lucide-react";

interface Visitor {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  purpose: string;
  status: string;
  qrToken: string | null;
  validFrom: string | null;
  validUntil: string | null;
  createdAt: string;
  host: { id: string; name: string };
}

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  CHECKED_IN: "neutral",
  CHECKED_OUT: "neutral",
  CANCELLED: "danger",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function GuestStatusPage() {
  const [visits, setVisits] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/visitors")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setVisits)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header title="Visit Status" breadcrumb={["Guest", "Status"]} />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-4 w-40 mb-3" />
                <Skeleton className="h-3 w-32 mb-2" />
                <Skeleton className="h-3 w-24 mb-3" />
                <Skeleton className="h-24 w-full rounded-lg" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <AlertCircle className="h-12 w-12 text-danger mb-4" />
            <p className="text-lg font-medium text-primary mb-1">Failed to load visits</p>
            <p className="text-sm text-tertiary">Please try again later.</p>
          </CardContent>
        </Card>
      ) : visits.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Calendar className="h-12 w-12 text-tertiary mb-4" />
            <p className="text-lg font-medium text-primary mb-1">No visits found</p>
            <p className="text-sm text-tertiary">Visit requests will appear here once submitted.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visits.map((visit) => (
            <Card key={visit.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-primary">{visit.host.name}</p>
                    <p className="text-xs text-tertiary font-mono mt-0.5">{visit.id}</p>
                  </div>
                  <Badge variant={STATUS_VARIANT[visit.status]}>{visit.status}</Badge>
                </div>
                <div className="space-y-1.5 text-xs text-tertiary mb-3">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    {visit.validFrom ? formatDate(visit.validFrom) : formatDate(visit.createdAt)}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {visit.purpose}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <UserPlus className="h-3 w-3" />
                    {visit.name} &bull; {visit.phone}
                  </p>
                </div>
                {visit.status === "APPROVED" && visit.qrToken && (
                  <div className="rounded-lg bg-surface border border-border p-3">
                    <div className="flex flex-col items-center gap-2">
                      <QRCodeSVG value={visit.qrToken} size={100} level="M" />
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
      )}
    </>
  );
}
