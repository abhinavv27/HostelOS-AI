"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { DashboardShell, Sidebar, AnnouncementBanner } from "@/components/layout";

export default function WardenLayout({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const { signOut } = useAuth();
  const pathname = usePathname();

  return (
    <DashboardShell
      sidebar={
        <Sidebar
          role="WARDEN"
          currentPath={pathname}
          userName={user?.fullName ?? undefined}
          onSignOut={() => signOut()}
        />
      }
    >
      <AnnouncementBanner role="WARDEN" />
      {children}
    </DashboardShell>
  );
}
