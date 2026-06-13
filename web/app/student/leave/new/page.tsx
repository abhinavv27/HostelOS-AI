"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Button, FileUploadZone, DatePicker12 } from "@/components/ui";
import { AlertCircle, Loader2 } from "lucide-react";

export default function NewLeavePage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      setError("Please select both start and end dates.");
      return;
    }
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leave-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          reason,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Failed to submit leave request");
      }

      router.push("/student/leave");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header
        title="Apply for Leave"
        breadcrumb={["Student", "Leave", "New"]}
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Leave Application</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-4">
              <DatePicker12
                dateFrom={startDate}
                dateTo={endDate}
                onDateFromChange={setStartDate}
                onDateToChange={setEndDate}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reason" className="text-sm font-medium text-primary">
                Reason
              </label>
              <textarea
                id="reason"
                rows={4}
                placeholder="Explain the reason for your leave..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="flex w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20 min-h-[100px] resize-y"
                required
              />
            </div>

            <FileUploadZone
              label="Attach documents (e.g. medical certificates, wedding invitations)"
              accept="image/*,application/pdf"
              maxSizeMB={5}
            />

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-danger/10 p-3 text-sm text-danger">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </Button>
              <Button type="reset" variant="secondary" onClick={() => router.push("/student/leave")}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
