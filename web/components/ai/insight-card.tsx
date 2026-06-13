import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

interface InsightCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actions?: ReactNode;
}

export function InsightCard({
  title,
  description,
  icon,
  actions,
}: InsightCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
          {icon ?? <Sparkles className="h-4 w-4 text-accent" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-primary">{title}</p>
          <p className="mt-1 text-sm text-secondary">{description}</p>
          {actions && <div className="mt-3 flex items-center gap-2">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
