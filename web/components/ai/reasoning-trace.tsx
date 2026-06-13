"use client";

import { ChevronRight } from "lucide-react";

interface ReasoningStep {
  node: string;
  output: string;
}

interface ReasoningTraceProps {
  steps: ReasoningStep[];
  duration?: string;
}

export function ReasoningTrace({ steps, duration }: ReasoningTraceProps) {
  return (
    <details className="group border border-border rounded-lg overflow-hidden">
      <summary className="flex items-center gap-2 px-4 py-3 bg-elevated cursor-pointer text-sm text-secondary hover:text-primary transition-colors">
        <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
        <span className="font-medium">View AI reasoning</span>
        <span className="ml-auto text-xs text-tertiary font-mono">
          {steps.length} step{steps.length !== 1 ? "s" : ""}
          {duration ? ` \u2022 ${duration}` : ""}
        </span>
      </summary>
      <div className="space-y-2 bg-base p-4 font-mono text-xs">
        {steps.map((step, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-4 shrink-0 select-none text-tertiary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-accent">{step.node}</span>
            <span className="text-tertiary">&rarr;</span>
            <span className="text-primary">{step.output}</span>
          </div>
        ))}
      </div>
    </details>
  );
}
