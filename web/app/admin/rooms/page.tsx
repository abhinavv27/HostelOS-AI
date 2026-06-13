"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, DoorOpen, Plus, AlertCircle } from "lucide-react";

interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  capacity: number;
  hostel: { id: string; name: string };
  students: { user: { name: string } }[];
}

const statusBadge: Record<string, "success" | "danger" | "warning"> = {
  Available: "success",
  Full: "danger",
  Maintenance: "warning",
};

function getRoomStatus(students: number, capacity: number): "Available" | "Full" | "Maintenance" {
  if (students >= capacity) return "Full";
  return "Available";
}

export default function AdminRooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRooms() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/rooms");
        if (!res.ok) throw new Error("Failed to fetch rooms");
        const data = await res.json();
        setRooms(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchRooms();
  }, []);

  return (
    <>
      <Header
        title="Room Management"
        breadcrumb={["Admin", "Rooms"]}
        actions={
          <Button>
            <DoorOpen className="h-4 w-4" />
            Add Room
          </Button>
        }
      />

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-primary mb-4">Room Overview</h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <Skeleton className="h-5 w-20 mb-2" />
                  <Skeleton className="h-4 w-32 mb-3" />
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-8 w-8 text-danger mb-3" />
            <p className="text-sm text-secondary mb-1">Failed to load rooms</p>
            <p className="text-xs text-tertiary mb-4">{error}</p>
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : rooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <DoorOpen className="h-8 w-8 text-tertiary mb-3" />
            <p className="text-sm text-secondary mb-1">No rooms found</p>
            <p className="text-xs text-tertiary">Rooms will appear here once added</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {rooms.map((room) => {
              const studentCount = room.students?.length ?? 0;
              const status = getRoomStatus(studentCount, room.capacity);
              return (
                <Card key={room.id} className="hover:border-border-hover transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated border border-border text-tertiary">
                          <DoorOpen className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-primary">{room.roomNumber}</p>
                          <p className="text-xs text-tertiary">
                            {room.hostel.name} &middot; Floor {room.floor}
                          </p>
                        </div>
                      </div>
                      <Badge variant={statusBadge[status]}>{status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-secondary">
                      <Users className="h-3.5 w-3.5" />
                      <span>{studentCount}/{room.capacity} occupants</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Room Allocation</CardTitle>
              <Button size="sm">
                <Plus className="h-4 w-4" />
                Allocate Room
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Student</label>
                <Input placeholder="Search student..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Room</label>
                <Input placeholder="e.g. A-101" />
              </div>
              <div className="flex items-end">
                <Button className="w-full">Assign</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
