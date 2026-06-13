"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QrCode } from "lucide-react";

const GATE_PASS_STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ACTIVE: "success",
  USED: "neutral",
  EXPIRED: "neutral",
  CANCELLED: "danger",
};

const GATE_PASSES = [
  { destination: "Going home for the weekend", from: "20 Jun 2026", to: "22 Jun 2026", status: "ACTIVE" },
  { destination: "Doctor's appointment", from: "15 Jun 2026", to: "16 Jun 2026", status: "PENDING" },
  { destination: "Short trip with friends", from: "10 May 2026", to: "12 May 2026", status: "USED" },
  { destination: "Family function", from: "01 Jun 2026", to: "03 Jun 2026", status: "CANCELLED" },
];

export default function GatePassesPage() {
  return (
    <>
      <Header
        title="Gate Passes"
        breadcrumb={["Student", "Gate Passes"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GATE_PASSES.map((pass, i) => (
          <Card key={i} className={pass.status === "ACTIVE" ? "border-student/30" : ""}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-medium text-primary">{pass.destination}</p>
                  <p className="text-xs text-tertiary mt-1">
                    {pass.from} – {pass.to}
                  </p>
                </div>
                <Badge variant={GATE_PASS_STATUS_VARIANT[pass.status] || "neutral"}>
                  {pass.status}
                </Badge>
              </div>
              <div className="flex items-center justify-center rounded-lg bg-surface border border-border p-3">
                <div className="flex flex-col items-center gap-2">
                  <div className="grid grid-cols-5 gap-0.5">
                    {[
                      1,1,1,1,1,
                      1,0,1,0,1,
                      1,0,1,0,1,
                      1,0,1,0,1,
                      1,1,1,1,1,
                    ].map((v, j) => (
                      <div
                        key={j}
                        className={`w-3 h-3 rounded-sm ${v ? "bg-primary" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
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
    </>
  );
}
