"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VerificationResult } from "@/components/ai/verification-result";
import { Scan, Camera, Check, X, Clock, AlertCircle } from "lucide-react";

interface VerifyResponse {
  valid: boolean;
  decision: string;
  reason: string;
  name: string;
  gatePass?: { id: string; validFrom: string; validUntil: string };
}

interface RecentLog {
  id: string;
  student: string;
  decision: string;
  datetime: string;
}

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  ALLOWED: "success",
  DENIED: "danger",
};

export default function SecurityScannerPage() {
  const [tokenId, setTokenId] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<VerifyResponse | null>(null);
  const [error, setError] = useState("");
  const [recentLogs, setRecentLogs] = useState<RecentLog[]>([]);

  const verifyToken = useCallback(async (token: string) => {
    if (!token.trim()) return;
    setVerifying(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/gate-passes/verify-and-use", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrToken: token.trim() }),
      });
      const data = await res.json();
      setResult(data);

      setRecentLogs((prev) => [
        { id: crypto.randomUUID(), student: data.name, decision: data.decision, datetime: new Date().toLocaleTimeString("en-IN") },
        ...prev.slice(0, 19),
      ]);
    } catch {
      setError("Failed to verify. Check connection and try again.");
    } finally {
      setVerifying(false);
    }
  }, []);

  return (
    <>
      <Header title="Gate Scanner" breadcrumb={["Security", "Scanner"]} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Scanner</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-surface p-12">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-elevated border border-border text-tertiary mb-4">
                <Camera className="h-10 w-10" />
              </div>
              <p className="text-lg font-medium text-primary mb-1">QR Scanner</p>
              <p className="text-sm text-tertiary text-center max-w-xs">
                Point camera at the student&apos;s gate pass QR code to verify
              </p>
              <Button className="mt-4" variant="secondary" disabled>
                <Scan className="h-4 w-4" />
                Start Scanning
              </Button>
              <p className="text-xs text-tertiary mt-2">Camera scanner coming soon</p>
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
                    onKeyDown={(e) => e.key === "Enter" && verifyToken(tokenId)}
                  />
                  <Button onClick={() => verifyToken(tokenId)} disabled={verifying}>
                    <Scan className="h-4 w-4" />
                    {verifying ? "Verifying..." : "Verify"}
                  </Button>
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-danger/30 bg-danger/5 p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-danger" />
                    <p className="text-sm text-danger">{error}</p>
                  </div>
                </div>
              )}

              {result ? (
                <VerificationResult
                  allowed={result.valid}
                  name={result.name}
                  reason={result.reason}
                  expiresAt={
                    result.gatePass
                      ? new Date(result.gatePass.validUntil).toLocaleDateString("en-IN")
                      : undefined
                  }
                />
              ) : (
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
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Verifications</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {recentLogs.length > 0 ? (
            <div className="divide-y divide-border">
              {recentLogs.map((v) => (
                <div key={v.id} className="flex items-center justify-between px-4 py-3 hover:bg-elevated transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        v.decision === "ALLOWED" ? "bg-success/10" : "bg-danger/10"
                      }`}
                    >
                      {v.decision === "ALLOWED" ? (
                        <Check className="h-4 w-4 text-success" />
                      ) : (
                        <X className="h-4 w-4 text-danger" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">{v.student}</p>
                      <p className="text-xs text-tertiary">{v.datetime}</p>
                    </div>
                  </div>
                  <Badge variant={STATUS_VARIANT[v.decision]}>{v.decision}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-sm text-tertiary">No verifications yet in this session</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
