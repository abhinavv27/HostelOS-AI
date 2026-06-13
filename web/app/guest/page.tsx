"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { QRCodeSVG } from "qrcode.react";
import { UserPlus, Calendar, Clock, QrCode, AlertCircle, Loader2, Phone } from "lucide-react";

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

export default function GuestVisitPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [date, setDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [visits, setVisits] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchVisits = () => {
    setLoading(true);
    setError(false);
    fetch("/api/visitors")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setVisits)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !purpose) return;
    setSubmitting(true);
    setFormError(null);

    const body: Record<string, string> = { name, phone, purpose };
    if (email) body.email = email;
    if (date) body.validFrom = new Date(date).toISOString();

    fetch("/api/visitors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(() => {
        setName("");
        setEmail("");
        setPhone("");
        setPurpose("");
        setDate("");
        fetchVisits();
      })
      .catch(() => setFormError("Failed to submit. Please try again."))
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <Header title="My Visit" breadcrumb={["Guest", "My Visit"]} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Request a Visit</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Your Name
                </label>
                <Input
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Email <span className="text-tertiary">(optional)</span>
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Phone Number
                </label>
                <Input
                  placeholder="Your contact number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Purpose of Visit
                </label>
                <Input
                  placeholder="e.g. Family visit, Personal"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Expected Date <span className="text-tertiary">(optional)</span>
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              {formError && (
                <p className="text-xs text-danger flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formError}
                </p>
              )}
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
                {submitting ? "Submitting..." : "Submit Request"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">My Visit Status</h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <Skeleton className="h-4 w-48 mb-3" />
                    <Skeleton className="h-3 w-32 mb-3" />
                    <Skeleton className="h-3 w-24" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : error ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <AlertCircle className="h-10 w-10 text-danger mb-3" />
                <p className="text-sm font-medium text-primary mb-1">Failed to load visits</p>
                <p className="text-xs text-tertiary">Please try again later.</p>
              </CardContent>
            </Card>
          ) : visits.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-10 w-10 text-tertiary mb-3" />
                <p className="text-sm font-medium text-primary mb-1">No visits yet</p>
                <p className="text-xs text-tertiary">Submit a visit request to see it here.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {visits.map((visit) => (
                <Card key={visit.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-tertiary border border-border">
                          <Calendar className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-primary">{visit.host.name}</p>
                          <p className="text-xs text-tertiary">{visit.purpose}</p>
                        </div>
                      </div>
                      <Badge variant={STATUS_VARIANT[visit.status]}>{visit.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-tertiary">
                      <span className="flex items-center gap-1">
                        <UserPlus className="h-3 w-3" />
                        {visit.name}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {visit.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {visit.validFrom ? formatDate(visit.validFrom) : formatDate(visit.createdAt)}
                      </span>
                    </div>
                    {visit.status === "APPROVED" && visit.qrToken && (
                      <div className="mt-3 flex items-center justify-center rounded-lg bg-surface border border-border p-3">
                        <div className="flex flex-col items-center gap-2">
                          <QRCodeSVG value={visit.qrToken} size={100} level="M" />
                          <span className="text-[10px] text-tertiary flex items-center gap-1">
                            <QrCode className="h-3 w-3" />
                            Your gate pass
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
