"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LEAVE_TYPES = ["Vacation", "Medical", "Emergency", "Other"];

export default function NewLeavePage() {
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
          <form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="type" className="text-sm font-medium text-primary">
                Leave Type
              </label>
              <select
                id="type"
                className="flex h-9 w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20"
              >
                <option value="" className="bg-surface">Select type</option>
                {LEAVE_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-surface">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="from" className="text-sm font-medium text-primary">
                  From Date
                </label>
                <Input id="from" type="date" />
              </div>
              <div className="space-y-2">
                <label htmlFor="to" className="text-sm font-medium text-primary">
                  To Date
                </label>
                <Input id="to" type="date" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="reason" className="text-sm font-medium text-primary">
                Reason
              </label>
              <textarea
                id="reason"
                rows={4}
                placeholder="Explain the reason for your leave..."
                className="flex w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20 min-h-[100px] resize-y"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit">Submit Request</Button>
              <Button type="reset" variant="secondary">
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
