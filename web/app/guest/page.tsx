"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus, Calendar, Clock, QrCode } from "lucide-react";

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  PENDING: "warning",
  APPROVED: "success",
  CHECKED_IN: "neutral",
  CHECKED_OUT: "neutral",
  CANCELLED: "danger",
};

const SUBMITTED_VISITS = [
  { visitor: "Amit Verma", student: "Rahul Sharma", phone: "+91 98765 43210", purpose: "Family visit", expectedDate: "20 Jun 2026", status: "APPROVED" },
  { visitor: "Amit Verma", student: "Arjun Singh", phone: "+91 98765 43210", purpose: "Friend visit", expectedDate: "15 Jun 2026", status: "PENDING" },
];

export default function GuestVisitPage() {
  const [name, setName] = useState("");
  const [student, setStudent] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [date, setDate] = useState("");

  return (
    <>
      <Header
        title="My Visit"
        breadcrumb={["Guest", "My Visit"]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Request a Visit</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Your Name
                </label>
                <Input
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Student to Visit
                </label>
                <Input
                  placeholder="Student name or room number"
                  value={student}
                  onChange={(e) => setStudent(e.target.value)}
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
                />
              </div>
              <div>
                <label className="text-xs font-medium text-secondary mb-1.5 block">
                  Expected Date
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full">
                <UserPlus className="h-4 w-4" />
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">My Visit Status</h2>
          <div className="space-y-3">
            {SUBMITTED_VISITS.map((visit, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-guest/10">
                        <Calendar className="h-4 w-4 text-guest" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary">{visit.student}</p>
                        <p className="text-xs text-tertiary">{visit.purpose}</p>
                      </div>
                    </div>
                    <Badge variant={STATUS_VARIANT[visit.status]}>{visit.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-tertiary">
                    <span className="flex items-center gap-1">
                      <UserPlus className="h-3 w-3" />
                      {visit.visitor}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {visit.expectedDate}
                    </span>
                  </div>
                  {visit.status === "APPROVED" && (
                    <div className="mt-3 flex items-center justify-center rounded-lg bg-surface border border-border p-3">
                      <div className="flex flex-col items-center gap-2">
                        <div className="grid grid-cols-5 gap-0.5">
                          {[1,1,1,1,1,1,0,1,0,1,1,0,1,0,1,1,0,1,0,1,1,1,1,1,1].map((v, j) => (
                            <div key={j} className={`w-3 h-3 rounded-sm ${v ? "bg-primary" : "bg-transparent"}`} />
                          ))}
                        </div>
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
        </div>
      </div>
    </>
  );
}
