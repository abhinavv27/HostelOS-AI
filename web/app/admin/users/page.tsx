"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, MoreHorizontal, UserPlus, AlertCircle, Users } from "lucide-react";

interface Student {
  id: string;
  regNo: string;
  phone: string;
  enrollmentYear: string;
  room: { roomNumber: string } | null;
  user: { id: string; name: string; email: string; role: string };
}

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStudents() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/students");
        if (!res.ok) throw new Error("Failed to fetch students");
        const data = await res.json();
        setStudents(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchStudents();
  }, []);

  const filtered = students.filter(
    (s) =>
      s.user.name.toLowerCase().includes(search.toLowerCase()) ||
      s.user.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.room?.roomNumber ?? "").toLowerCase().includes(search.toLowerCase()),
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

      <div className="space-y-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-surface">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-tertiary" />
            <Input
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <span className="text-xs text-tertiary">{loading ? "..." : `${filtered.length} students`}</span>
        </div>

        {loading ? (
          <Card className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-16" />
              </div>
            ))}
          </Card>
        ) : error ? (
          <Card className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-8 w-8 text-danger mb-3" />
            <p className="text-sm text-secondary mb-1">Failed to load students</p>
            <p className="text-xs text-tertiary mb-4">{error}</p>
            <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </Card>
        ) : filtered.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-12 text-center">
            <Users className="h-8 w-8 text-tertiary mb-3" />
            <p className="text-sm text-secondary mb-1">
              {search ? "No students match your search" : "No students found"}
            </p>
            <p className="text-xs text-tertiary">
              {search ? "Try a different search term" : "Students will appear here once registered"}
            </p>
          </Card>
        ) : (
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
                <TableRow key={student.id}>
                  <TableCell className="font-medium text-primary">{student.user.name}</TableCell>
                  <TableCell>{student.user.email}</TableCell>
                  <TableCell>{student.room?.roomNumber ?? "Not assigned"}</TableCell>
                  <TableCell>
                    <Badge variant={student.room ? "success" : "neutral"}>
                      {student.room ? "Active" : "Inactive"}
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
        )}
      </div>
    </>
  );
}
