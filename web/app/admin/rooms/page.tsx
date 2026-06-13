"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, DoorOpen, Plus } from "lucide-react";

const ROOMS = [
  { number: "A-101", block: "A", floor: 1, capacity: 4, occupants: 4, status: "Full" as const },
  { number: "A-102", block: "A", floor: 1, capacity: 4, occupants: 3, status: "Available" as const },
  { number: "A-201", block: "A", floor: 2, capacity: 4, occupants: 2, status: "Available" as const },
  { number: "B-101", block: "B", floor: 1, capacity: 2, occupants: 2, status: "Full" as const },
  { number: "B-102", block: "B", floor: 1, capacity: 2, occupants: 0, status: "Available" as const },
  { number: "B-201", block: "B", floor: 2, capacity: 3, occupants: 1, status: "Available" as const },
  { number: "C-101", block: "C", floor: 1, capacity: 4, occupants: 4, status: "Full" as const },
  { number: "C-102", block: "C", floor: 1, capacity: 4, occupants: 4, status: "Maintenance" as const },
];

const statusBadge = {
  Available: "success" as const,
  Full: "danger" as const,
  Maintenance: "warning" as const,
};

export default function AdminRooms() {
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ROOMS.map((room) => (
            <Card key={room.number} className="hover:border-border-hover transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin/10">
                      <DoorOpen className="h-4 w-4 text-admin" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">{room.number}</p>
                      <p className="text-xs text-tertiary">Block {room.block} · Floor {room.floor}</p>
                    </div>
                  </div>
                  <Badge variant={statusBadge[room.status]}>{room.status}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <Users className="h-3.5 w-3.5" />
                  <span>{room.occupants}/{room.capacity} occupants</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
