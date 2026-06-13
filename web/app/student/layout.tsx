"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Sidebar } from "@/components/layout/sidebar";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const { signOut } = useAuth();
  const pathname = usePathname();

  return (
    <DashboardShell
      sidebar={
        <Sidebar
          role="STUDENT"
          currentPath={pathname}
          userName={user?.fullName ?? undefined}
          onSignOut={() => signOut()}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
