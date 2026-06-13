"use client";

import { useUser } from "@clerk/nextjs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Mail, MapPin, Hash } from "lucide-react";

export default function ProfilePage() {
  const { user } = useUser();

  const details = [
    { label: "Student ID", value: "STU-2024-0042", icon: Hash },
    { label: "Email", value: user?.primaryEmailAddress?.emailAddress || "student@hostelos.ai", icon: Mail },
    { label: "Room", value: "Block B, Floor 3, Room 307", icon: MapPin },
    { label: "Course", value: "B.Tech Computer Science", icon: GraduationCap },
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
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-student/10">
                <span className="text-xl font-semibold text-student">
                  {user?.firstName?.charAt(0) || "S"}
                  {user?.lastName?.charAt(0) || ""}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-primary">
                  {user?.fullName || "Student Name"}
                </h2>
                <p className="text-sm text-secondary">
                  {user?.primaryEmailAddress?.emailAddress || "student@hostelos.ai"}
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
                      <p className="text-sm text-primary">{detail.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
