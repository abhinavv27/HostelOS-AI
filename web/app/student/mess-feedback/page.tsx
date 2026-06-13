"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MEAL_TYPES } from "@/lib/constants";
import { Star } from "lucide-react";

const PREVIOUS_FEEDBACK = [
  { meal: "LUNCH", rating: 4, comments: "Good food today, dal was nice.", date: "12 Jun 2026" },
  { meal: "BREAKFAST", rating: 3, comments: "Poha was okay, could be better.", date: "11 Jun 2026" },
  { meal: "DINNER", rating: 5, comments: "Paneer was excellent!", date: "10 Jun 2026" },
  { meal: "LUNCH", rating: 2, comments: "Rice was undercooked.", date: "09 Jun 2026" },
];

export default function MessFeedbackPage() {
  return (
    <>
      <Header
        title="Mess Feedback"
        breadcrumb={["Student", "Mess Feedback"]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Submit Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="meal" className="text-sm font-medium text-primary">
                  Meal Type
                </label>
                <select
                  id="meal"
                  className="flex h-9 w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20"
                >
                  <option value="" className="bg-surface">Select meal</option>
                  {MEAL_TYPES.map((meal) => (
                    <option key={meal} value={meal} className="bg-surface">
                      {meal.charAt(0) + meal.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary">Rating</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-tertiary hover:text-warning transition-colors"
                    >
                      <Star className="h-5 w-5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="comments" className="text-sm font-medium text-primary">
                  Comments
                </label>
                <textarea
                  id="comments"
                  rows={4}
                  placeholder="Share your feedback about the meal..."
                  className="flex w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20 min-h-[100px] resize-y"
                />
              </div>

              <Button type="submit">Submit Feedback</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Previous Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {PREVIOUS_FEEDBACK.map((fb, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-surface p-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-primary">
                      {fb.meal.charAt(0) + fb.meal.slice(1).toLowerCase()}
                    </span>
                    <span className="text-[10px] text-tertiary">{fb.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3 w-3 ${
                          s <= fb.rating ? "text-warning fill-warning" : "text-tertiary"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-secondary">{fb.comments}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
