"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { COMPLAINT_CATEGORIES } from "@/lib/constants";

export default function NewComplaintPage() {
  return (
    <>
      <Header
        title="Submit a Complaint"
        breadcrumb={["Student", "Complaints", "New"]}
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>New Complaint</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-medium text-primary">
                Title
              </label>
              <Input id="title" placeholder="Brief description of the issue" />
            </div>

            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-medium text-primary">
                Category
              </label>
              <select
                id="category"
                className="flex h-9 w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20"
              >
                <option value="" className="bg-surface">Select a category</option>
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-surface">
                    {cat.charAt(0) + cat.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium text-primary">
                Description
              </label>
              <textarea
                id="description"
                rows={5}
                placeholder="Describe the issue in detail..."
                className="flex w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20 min-h-[100px] resize-y"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit">Submit Complaint</Button>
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
