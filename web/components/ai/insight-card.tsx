"use client";

import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Badge21 } from "@/components/ui/badge-21";
import { ReasoningTrace } from "./reasoning-trace";

interface InsightCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  badgeText?: string;
  badgeVariant?: "success" | "warning" | "danger" | "neutral" | "info" | "accent";
  reasoningSteps?: { node: string; output: string }[];
  reasoningDuration?: string;
  actions?: ReactNode;
}

export function InsightCard({
  title,
  description,
  icon,
  badgeText,
  badgeVariant = "neutral",
  reasoningSteps,
  reasoningDuration,
  actions,
}: InsightCardProps) {
  return (
    <div className="group relative rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5">
      {/* Decorative top corner sparkle */}
      <div className="absolute top-4 right-4 text-accent/20 transition-colors duration-300 group-hover:text-accent/40">
        <Sparkles className="h-4 w-4" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-elevated text-tertiary">
            {icon ?? <Sparkles className="h-4 w-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-sm font-medium text-primary">{title}</h3>
              {badgeText && (
                badgeVariant === "accent" ? (
                  <Badge21>{badgeText}</Badge21>
                ) : (
                  <Badge variant={badgeVariant}>{badgeText}</Badge>
                )
              )}
            </div>
            <p className="text-sm text-secondary leading-relaxed">{description}</p>
          </div>
        </div>

        {reasoningSteps && reasoningSteps.length > 0 && (
          <div className="mt-1">
            <ReasoningTrace steps={reasoningSteps} duration={reasoningDuration} />
          </div>
        )}

        {actions && <div className="flex items-center gap-2 pt-1">{actions}</div>}
      </div>
    </div>
  );
}
