"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Role } from "@/lib/constants";
import {
  GraduationCap,
  Shield,
  LayoutDashboard,
  Scan,
  UserPlus,
  FileText,
  Calendar,
  Receipt,
  CalendarCheck,
  Users,
  DoorOpen,
  BarChart3,
  ClipboardList,
  ClipboardCheck,
  LogOut,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ROLE_ACCENT: Record<Role, string> = {
  STUDENT: "student",
  WARDEN: "warden",
  ADMIN: "admin",
  SECURITY: "security",
  GUEST: "guest",
};

const ROLE_ICON: Record<Role, LucideIcon> = {
  STUDENT: GraduationCap,
  WARDEN: Shield,
  ADMIN: LayoutDashboard,
  SECURITY: Scan,
  GUEST: UserPlus,
};

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: Record<Role, NavItem[]> = {
  STUDENT: [
    { label: "Dashboard", href: "/student", icon: GraduationCap },
    { label: "Complaints", href: "/student/complaints", icon: FileText },
    { label: "Leave", href: "/student/leave", icon: Calendar },
    { label: "Bills", href: "/student/bills", icon: Receipt },
  ],
  WARDEN: [
    { label: "Dashboard", href: "/warden", icon: Shield },
    { label: "Leaves", href: "/warden/leaves", icon: CalendarCheck },
    { label: "Complaints", href: "/warden/complaints", icon: FileText },
    { label: "Visitors", href: "/warden/visitors", icon: Users },
  ],
  ADMIN: [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Rooms", href: "/admin/rooms", icon: DoorOpen },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Bills", href: "/admin/bills", icon: Receipt },
    { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  ],
  SECURITY: [
    { label: "Scanner", href: "/security", icon: Scan },
    { label: "Gate Logs", href: "/security/logs", icon: ClipboardList },
    { label: "Visitors", href: "/security/visitors", icon: Users },
  ],
  GUEST: [
    { label: "My Visit", href: "/guest", icon: UserPlus },
    { label: "Status", href: "/guest/status", icon: ClipboardCheck },
  ],
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

interface SidebarProps {
  role: Role;
  currentPath: string;
  userName?: string;
  onSignOut?: () => void;
}

export function Sidebar({ role, currentPath, userName, onSignOut }: SidebarProps) {
  const accent = ROLE_ACCENT[role];
  const RoleIcon = ROLE_ICON[role];
  const items = NAV_ITEMS[role];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-60 flex-col border-r border-border bg-base">
      <div className={cn("flex items-center gap-2 border-b border-border px-5 py-4")}>
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", `bg-${accent}/10`)}>
          <RoleIcon className={cn("h-4 w-4", `text-${accent}`)} />
        </div>
        <span className="text-sm font-semibold tracking-tight text-primary">HostelOS</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? cn(`bg-${accent}/10`, `text-${accent}`)
                  : "text-secondary hover:bg-elevated hover:text-primary"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
              {isActive && <ChevronRight className={cn("ml-auto h-3.5 w-3.5", `text-${accent}`)} />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-elevated text-xs font-medium text-secondary">
            {userName ? getInitials(userName) : <Users className="h-4 w-4" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-primary">
              {userName || "User"}
            </p>
          </div>
          {onSignOut && (
            <button
              onClick={onSignOut}
              className="flex h-7 w-7 items-center justify-center rounded-md text-tertiary hover:bg-elevated hover:text-danger transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
