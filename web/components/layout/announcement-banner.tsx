"use client";

import { useState, useEffect } from "react";
import { Megaphone, X, Sparkles, Bell } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Role } from "@/lib/constants";

interface AnnouncementBannerProps {
  role: Role;
}

const ANNOUNCEMENTS: Record<Role, { text: string; urgent: boolean; iconType: "mega" | "spark" | "bell" }[]> = {
  STUDENT: [
    { text: "Mess fee payment deadline is June 20th. Please settle all pending dues.", urgent: true, iconType: "mega" },
    { text: "Block A lift maintenance scheduled for tomorrow between 10 AM and 1 PM.", urgent: false, iconType: "bell" }
  ],
  WARDEN: [
    { text: "AI anomaly detected: High frequency of plumbing complaints reported in Block B.", urgent: true, iconType: "spark" },
    { text: "Warden meeting scheduled in the main office today at 4:00 PM.", urgent: false, iconType: "bell" }
  ],
  ADMIN: [
    { text: "System Info: Database backup completed successfully at 03:00 AM.", urgent: false, iconType: "bell" },
    { text: "Database Sync: Local user tables are actively synchronized with Neon Cloud.", urgent: false, iconType: "spark" }
  ],
  SECURITY: [
    { text: "Security Alert: Night shift patrolling checks are active around the main gate.", urgent: true, iconType: "mega" },
    { text: "Gate Pass Scanner system is online and connected.", urgent: false, iconType: "bell" }
  ],
  GUEST: [
    { text: "Welcome! Please keep your QR visitor pass ready to scan at the gate.", urgent: true, iconType: "mega" }
  ]
};

export function AnnouncementBanner({ role }: AnnouncementBannerProps) {
  const [items, setItems] = useState(ANNOUNCEMENTS[role] || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setItems(ANNOUNCEMENTS[role] || []);
    setCurrentIndex(0);
    setIsVisible(true);
  }, [role]);

  // Automatically cycle through multiple announcements if they exist
  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [items]);

  if (!isVisible || items.length === 0) return null;

  const currentItem = items[currentIndex];
  const Icon = currentItem.iconType === "spark"
    ? Sparkles
    : currentItem.iconType === "bell"
      ? Bell
      : Megaphone;

  return (
    <div
      className={cn(
        "relative overflow-hidden mb-6 rounded-xl border px-4 py-3.5 transition-all duration-500 animate-in fade-in slide-in-from-top-2",
        currentItem.urgent
          ? "border-danger/10 bg-gradient-to-r from-danger/5 via-danger/10 to-danger/5 text-danger"
          : "border-accent/10 bg-gradient-to-r from-accent/5 via-accent/10 to-accent/5 text-accent"
      )}
    >
      {/* Decorative background pulsing glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent pointer-events-none" />

      <div className="flex items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg animate-pulse",
              currentItem.urgent ? "bg-danger/10 text-danger" : "bg-accent/10 text-accent"
            )}
          >
            <Icon className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary mr-2">
              {currentItem.urgent ? "Alert" : "Announcement"}
            </span>
            <span className="text-sm font-medium text-primary">
              {currentItem.text}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-tertiary hover:bg-elevated hover:text-primary transition-colors"
          title="Dismiss"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
