import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = {
  success: "bg-success/10 text-[#4ade80]",
  warning: "bg-warning/10 text-[#facc15]",
  danger: "bg-danger/10 text-[#f87171]",
  neutral: "bg-muted text-secondary",
} as const;

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof badgeVariants;
}

function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md",
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
export type { BadgeProps };
