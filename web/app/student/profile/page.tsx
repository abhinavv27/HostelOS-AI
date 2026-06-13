"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { GraduationCap, Mail, MapPin, Hash, AlertCircle } from "lucide-react";

interface StudentProfile {
  id: string;
  regNo: string;
  phone: string;
  enrollmentYear: number;
  parentName: string;
  parentPhone: string;
  room: {
    roomNumber: string;
    floor: string;
    hostel: { name: string };
  } | null;
  user: { name: string; email: string };
}

export default function ProfilePage() {
  const { user } = useUser();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/students/me")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setProfile)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const roomLabel = profile?.room
    ? `${profile.room.hostel.name}, Floor ${profile.room.floor}, Room ${profile.room.roomNumber}`
    : "Not assigned";

  const details = [
    { label: "Registration No.", value: profile?.regNo || "\u2014", icon: Hash },
    { label: "Email", value: user?.primaryEmailAddress?.emailAddress || profile?.user?.email || "student@hostelos.ai", icon: Mail },
    { label: "Room", value: roomLabel, icon: MapPin },
    { label: "Enrollment Year", value: profile?.enrollmentYear ? String(profile.enrollmentYear) : "\u2014", icon: GraduationCap },
  ];

  return (
    <>
      <Header
        title="Profile"
        breadcrumb={["Student", "Profile"]}
      />

      <div className="max-w-2xl space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-elevated border border-border">
                <span className="text-xl font-semibold text-accent">
                  {user?.firstName?.charAt(0) || "S"}
                  {user?.lastName?.charAt(0) || ""}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-primary">
                  {user?.fullName || profile?.user?.name || "Student Name"}
                </h2>
                <p className="text-sm text-secondary">
                  {user?.primaryEmailAddress?.emailAddress || profile?.user?.email || "student@hostelos.ai"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
          </CardHeader>
          <CardContent>
            {error ? (
              <div className="flex flex-col items-center justify-center py-8">
                <AlertCircle className="h-10 w-10 text-danger mb-3" />
                <p className="text-sm text-primary mb-1">Failed to load profile details</p>
                <p className="text-xs text-tertiary">Please try again later.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {details.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <div key={detail.label} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated">
                        <Icon className="h-4 w-4 text-secondary" />
                      </div>
                      <div>
                        <p className="text-xs text-tertiary">{detail.label}</p>
                        {loading ? (
                          <Skeleton className="h-4 w-40 mt-0.5" />
                        ) : (
                          <p className="text-sm text-primary">{detail.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
