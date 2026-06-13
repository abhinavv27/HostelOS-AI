"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MEAL_TYPES } from "@/lib/constants";
import { Star, AlertCircle, Loader2, Utensils } from "lucide-react";

interface MessFeedback {
  id: string;
  rating: number;
  comment: string;
  mealType: string;
  date: string;
  user: { name: string };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function MessFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<MessFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mealType, setMealType] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const fetchFeedback = () => {
    setLoading(true);
    setError(false);
    fetch("/api/mess-feedback")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setFeedbacks)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/mess-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          comment: comment || undefined,
          mealType,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Failed to submit feedback");
      }

      setMealType("");
      setRating(0);
      setComment("");
      fetchFeedback();
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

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
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="meal" className="text-sm font-medium text-primary">
                  Meal Type
                </label>
                <select
                  id="meal"
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                  className="flex h-9 w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20"
                  required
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
                      onClick={() => setRating(star)}
                      className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        star <= rating
                          ? "text-warning"
                          : "text-tertiary hover:text-warning"
                      }`}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating ? "fill-warning" : ""
                        }`}
                      />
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
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="flex w-full rounded-lg border border-border bg-base px-3 py-2 text-sm text-primary placeholder:text-tertiary focus:outline-none focus:ring-2 focus:border-accent focus:ring-accent/20 min-h-[100px] resize-y"
                />
              </div>

              {submitError && (
                <div className="flex items-center gap-2 rounded-lg bg-danger/10 p-3 text-sm text-danger">
                  <AlertCircle className="h-4 w-4" />
                  {submitError}
                </div>
              )}

              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Feedback"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Previous Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="rounded-lg border border-border bg-surface p-3">
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-20 mb-2" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-12">
                <AlertCircle className="h-10 w-10 text-danger mb-3" />
                <p className="text-sm text-tertiary">Failed to load feedback.</p>
              </div>
            ) : feedbacks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Utensils className="h-10 w-10 text-tertiary mb-3" />
                <p className="text-sm font-medium text-primary mb-1">No feedback yet</p>
                <p className="text-xs text-tertiary">Your submitted feedback will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {feedbacks.map((fb) => (
                  <div
                    key={fb.id}
                    className="rounded-lg border border-border bg-surface p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-primary">
                        {fb.mealType.charAt(0) + fb.mealType.slice(1).toLowerCase()}
                      </span>
                      <span className="text-[10px] text-tertiary">{formatDate(fb.date)}</span>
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
                    {fb.comment && (
                      <p className="text-xs text-secondary">{fb.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
