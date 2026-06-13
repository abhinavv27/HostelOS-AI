import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface HeaderProps {
  breadcrumb?: string[];
  title: string;
  actions?: ReactNode;
}

export function Header({ breadcrumb, title, actions }: HeaderProps) {
  return (
    <header className="flex items-center justify-between mb-6">
      <div>
        {breadcrumb && breadcrumb.length > 0 && (
          <p className="text-sm text-tertiary">
            {breadcrumb.map((crumb, i) => (
              <span key={i}>
                {crumb}
                {i < breadcrumb.length - 1 && <span className="mx-1">/</span>}
              </span>
            ))}
          </p>
        )}
        <h1 className={cn("text-2xl font-semibold tracking-tight text-primary", breadcrumb ? "mt-1" : "")}>
          {title}
        </h1>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
}
