"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, GraduationCap, Building2, Scan, UserPlus, ArrowRight } from "lucide-react";

const roles = [
  { label: "Student", icon: GraduationCap, href: "/student", color: "text-student" },
  { label: "Warden", icon: Shield, href: "/warden", color: "text-warden" },
  { label: "Admin", icon: Building2, href: "/admin", color: "text-admin" },
  { label: "Security", icon: Scan, href: "/security", color: "text-security" },
  { label: "Guest", icon: UserPlus, href: "/guest", color: "text-guest" },
];

export default function LandingPage() {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      const role = (user.publicMetadata as { role?: string })?.role || "STUDENT";
      const redirectMap: Record<string, string> = {
        STUDENT: "/student",
        WARDEN: "/warden",
        ADMIN: "/admin",
        SECURITY: "/security",
        GUEST: "/guest",
      };
      router.push(redirectMap[role] || "/student");
    }
  }, [user, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base px-4">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
            <Building2 className="h-6 w-6 text-accent" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">HostelOS AI</h1>
        </div>
        <p className="mb-10 text-lg text-secondary">
          AI-powered hostel operations platform. Manage complaints, leave requests,
          gate passes, billing, and more — all in one place.
        </p>

        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link
                key={role.label}
                href="/sign-in"
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-hover hover:bg-elevated"
              >
                <Icon className={`h-6 w-6 ${role.color}`} />
                <span className="text-sm font-medium text-primary">{role.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-elevated"
          >
            Get Started
          </Link>
        </div>
      </div>

      <footer className="mt-16 text-sm text-tertiary">
        HostelOS AI &mdash; Built with Next.js, Clerk, Prisma &amp; LangGraph
      </footer>
    </div>
  );
}
