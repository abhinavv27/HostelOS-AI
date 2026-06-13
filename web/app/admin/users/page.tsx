"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, MoreHorizontal, UserPlus } from "lucide-react";

const STUDENTS = [
  { name: "Rahul Sharma", email: "rahul.sharma@hostel.edu", room: "A-101", status: "Active" as const },
  { name: "Priya Patel", email: "priya.patel@hostel.edu", room: "B-204", status: "Active" as const },
  { name: "Amit Singh", email: "amit.singh@hostel.edu", room: "A-305", status: "Active" as const },
  { name: "Sneha Reddy", email: "sneha.reddy@hostel.edu", room: "C-102", status: "Inactive" as const },
  { name: "Arjun Nair", email: "arjun.nair@hostel.edu", room: "B-110", status: "Active" as const },
  { name: "Meera Joshi", email: "meera.joshi@hostel.edu", room: "A-208", status: "Active" as const },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");

  const filtered = STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.room.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Header
        title="Manage Students"
        breadcrumb={["Admin", "Users"]}
        actions={
          <Button>
            <UserPlus className="h-4 w-4" />
            Add Student
          </Button>
        }
      />

      <Card>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-tertiary" />
            <Input
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <span className="text-xs text-tertiary">{filtered.length} students</span>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-16">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((student) => (
              <TableRow key={student.email}>
                <TableCell className="font-medium text-primary">{student.name}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.room}</TableCell>
                <TableCell>
                  <Badge variant={student.status === "Active" ? "success" : "neutral"}>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
