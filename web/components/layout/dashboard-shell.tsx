import type { ReactNode } from "react";
import { Header } from "./header";

interface DashboardShellProps {
  sidebar: ReactNode;
  children: ReactNode;
}

function DashboardShell({ sidebar, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-base">
      {sidebar}
      <div className="pl-60">
        <main className="mx-auto max-w-7xl p-6">{children}</main>
      </div>
    </div>
  );
}

DashboardShell.Header = Header;

export { DashboardShell };
