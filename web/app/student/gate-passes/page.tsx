"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, AlertCircle } from "lucide-react";

interface GatePass {
  id: string;
  qrToken: string;
  status: string;
  validFrom: string;
  validUntil: string;
  usedAt: string | null;
  leaveRequest?: {
    reason: string;
  } | null;
}

const GATE_PASS_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ACTIVE: "success",
  USED: "neutral",
  EXPIRED: "neutral",
  CANCELLED: "danger",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function GatePassesPage() {
  const [passes, setPasses] = useState<GatePass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/gate-passes")
      .then((r) => r.json())
      .then(setPasses)
      .finally(() => setLoading(false));
  }, []);

  const activePasses = passes.filter((p) => p.status === "ACTIVE");
  const otherPasses = passes.filter((p) => p.status !== "ACTIVE");

  return (
    <>
      <Header title="Gate Passes" breadcrumb={["Student", "Gate Passes"]} />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-4 w-48 mb-3" />
                <Skeleton className="h-3 w-32 mb-3" />
                <Skeleton className="h-28 w-full rounded-lg" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : passes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <QrCode className="h-12 w-12 text-tertiary mb-4" />
            <p className="text-lg font-medium text-primary mb-1">No gate passes yet</p>
            <p className="text-sm text-tertiary text-center max-w-sm">
              Gate passes are automatically generated when your leave request is approved by the warden.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {activePasses.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-3">
                Active Passes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePasses.map((pass) => (
                  <Card key={pass.id} className="border-student/30">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium text-primary">
                            {pass.leaveRequest?.reason ?? "Gate Pass"}
                          </p>
                          <p className="text-xs text-tertiary mt-1">
                            {formatDate(pass.validFrom)} – {formatDate(pass.validUntil)}
                          </p>
                        </div>
                        <Badge variant={GATE_PASS_STATUS_VARIANT[pass.status] || "neutral"}>
                          {pass.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-center rounded-lg bg-surface border border-border p-4">
                        <div className="flex flex-col items-center gap-2">
                          <QRCodeSVG value={pass.qrToken} size={120} level="M" />
                          <span className="text-[10px] text-tertiary flex items-center gap-1">
                            <QrCode className="h-3 w-3" />
                            Scan on exit
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {otherPasses.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-secondary uppercase tracking-wide mb-3">
                History
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherPasses.map((pass) => (
                  <Card key={pass.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium text-primary">
                            {pass.leaveRequest?.reason ?? "Gate Pass"}
                          </p>
                          <p className="text-xs text-tertiary mt-1">
                            {formatDate(pass.validFrom)} – {formatDate(pass.validUntil)}
                          </p>
                        </div>
                        <Badge variant={GATE_PASS_STATUS_VARIANT[pass.status] || "neutral"}>
                          {pass.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-center rounded-lg bg-surface border border-border p-3">
                        <div className="flex flex-col items-center gap-2 opacity-40">
                          <QRCodeSVG value={pass.qrToken} size={80} level="M" />
                          <span className="text-[10px] text-tertiary flex items-center gap-1">
                            <QrCode className="h-3 w-3" />
                            {pass.status === "USED" ? `Used ${formatDate(pass.usedAt!)}` : pass.status}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
