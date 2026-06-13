"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scan, Camera, Check, X, Clock } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ALLOWED: "success",
  DENIED: "danger",
};

const RECENT_VERIFICATIONS = [
  { student: "Rahul Sharma", status: "ALLOWED", timestamp: "2:30 PM" },
  { student: "Priya Patel", status: "ALLOWED", timestamp: "2:15 PM" },
  { student: "Arjun Singh", status: "DENIED", timestamp: "1:45 PM" },
  { student: "Sneha Gupta", status: "ALLOWED", timestamp: "1:20 PM" },
  { student: "Vikram Reddy", status: "ALLOWED", timestamp: "12:55 PM" },
];

export default function SecurityScannerPage() {
  const [tokenId, setTokenId] = useState("");

  return (
    <>
      <Header
        title="Gate Scanner"
        breadcrumb={["Security", "Scanner"]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>QR Scanner</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-surface p-12">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-security/10 mb-4">
                <Camera className="h-10 w-10 text-security" />
              </div>
              <p className="text-lg font-medium text-primary mb-1">QR Scanner</p>
              <p className="text-sm text-tertiary text-center max-w-xs">
                Point camera at the student's gate pass QR code to verify
              </p>
              <Button className="mt-4" variant="secondary">
                <Scan className="h-4 w-4" />
                Start Scanning
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manual Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Gate Pass Token / ID
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter pass ID..."
                    value={tokenId}
                    onChange={(e) => setTokenId(e.target.value)}
                  />
                  <Button>
                    <Scan className="h-4 w-4" />
                    Verify
                  </Button>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-surface p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral text-tertiary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-tertiary">No token scanned yet</p>
                    <p className="text-xs text-tertiary mt-0.5">
                      Enter a gate pass ID above or use the QR scanner
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Verifications</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {RECENT_VERIFICATIONS.length > 0 ? (
            <div className="divide-y divide-border">
              {RECENT_VERIFICATIONS.map((v, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-elevated transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        v.status === "ALLOWED" ? "bg-success/10" : "bg-danger/10"
                      }`}
                    >
                      {v.status === "ALLOWED" ? (
                        <Check className="h-4 w-4 text-success" />
                      ) : (
                        <X className="h-4 w-4 text-danger" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">{v.student}</p>
                      <p className="text-xs text-tertiary">{v.timestamp}</p>
                    </div>
                  </div>
                  <Badge variant={STATUS_VARIANT[v.status]}>{v.status}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-sm text-tertiary">No verifications yet today</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
