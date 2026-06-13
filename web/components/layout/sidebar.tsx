"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Role } from "@/lib/constants";
import { useUser } from "@clerk/nextjs";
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
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  const accent = ROLE_ACCENT[role];
  const RoleIcon = ROLE_ICON[role];
  const items = NAV_ITEMS[role];

  const actualRole = (user?.publicMetadata?.role as Role) || "STUDENT";
  const isActualAdmin = actualRole === "ADMIN";

  const portals = [
    { label: "Admin Portal", href: "/admin", role: "ADMIN" as Role },
    { label: "Warden Portal", href: "/warden", role: "WARDEN" as Role },
    { label: "Student Portal", href: "/student", role: "STUDENT" as Role },
    { label: "Security Portal", href: "/security", role: "SECURITY" as Role },
    { label: "Guest Portal", href: "/guest", role: "GUEST" as Role },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-60 flex-col border-r border-border bg-base">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle">
          <RoleIcon className="h-4 w-4 text-accent" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-primary">HostelOS</span>
      </div>

      <nav className="flex-1 space-y-1 py-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-5 py-2 text-sm font-medium transition-all border-l-2",
                isActive
                  ? "bg-accent-subtle text-primary border-accent"
                  : "border-transparent text-secondary hover:bg-elevated hover:text-primary"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0 transition-colors", isActive ? "text-accent" : "text-tertiary group-hover:text-secondary")} />
              <span>{item.label}</span>
              {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 text-accent" />}
            </Link>
          );
        })}
      </nav>

      {isActualAdmin && (
        <div className="border-t border-border px-4 py-3">
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-tertiary">
            Switch Portal
          </label>
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-primary hover:border-border-hover transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{role.charAt(0) + role.slice(1).toLowerCase()} Portal</span>
              </div>
              <ChevronRight className={cn("h-3 w-3 text-secondary transition-transform", isOpen ? "rotate-90" : "")} />
            </button>
            {isOpen && (
              <div className="absolute bottom-full left-0 z-50 mb-1 w-full rounded-lg border border-border bg-surface p-1 shadow-lg">
                {portals.map((p) => {
                  const isCurrent = p.role === role;
                  return (
                    <Link
                      key={p.role}
                      href={p.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium transition-colors",
                        isCurrent
                          ? "bg-accent-subtle text-accent"
                          : "text-secondary hover:bg-elevated hover:text-primary"
                      )}
                    >
                      <div className={cn("h-1.5 w-1.5 rounded-full", isCurrent ? "bg-accent" : "bg-tertiary")} />
                      {p.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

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
