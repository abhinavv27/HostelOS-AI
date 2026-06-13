"use client";

import { useId } from "react";
import { Folder, Pencil, Trash } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const projects = [
  {
    id: "1",
    name: "Dashboard Redesign",
    owner: "Aarav Sharma",
    status: "Completed",
    tasks: 24,
    budget: "₹45,000",
  },
  {
    id: "2",
    name: "Mobile App ui",
    owner: "Priya Verma",
    status: "In Progress",
    tasks: 12,
    budget: "₹28,000",
  },
  {
    id: "3",
    name: "Landing Page Revamp",
    owner: "Rohan Gupta",
    status: "On Hold",
    tasks: 8,
    budget: "₹12,000",
  },
  {
    id: "4",
    name: "Analytics Integration",
    owner: "Sneha Kapoor",
    status: "In Progress",
    tasks: 16,
    budget: "₹32,000",
  },
  {
    id: "5",
    name: "API Optimization",
    owner: "Kunal Mehta",
    status: "Completed",
    tasks: 20,
    budget: "₹50,000",
  },
];

const getStatusClass = (status: string) => {
  switch (status) {
    case "Completed":
      return "bg-success/10 text-success border-success/20";
    case "In Progress":
      return "bg-accent/10 text-accent border-accent/20";
    case "On Hold":
      return "bg-warning/10 text-warning border-warning/20";
    default:
      return "";
  }
};

export function Table14() {
  const selectAllId = useId();

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-elevated/40">
              <TableHead className="w-12">
                <Checkbox id={selectAllId} aria-label="select-all" />
              </TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tasks</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {projects.map((item) => (
              <TableRow
                key={item.id}
                className="transition-colors hover:bg-elevated/50"
              >
                <TableCell>
                  <Checkbox
                    id={`table-checkbox-${item.id}`}
                    aria-label={`project-checkbox-${item.id}`}
                  />
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Folder className="text-tertiary h-4 w-4 shrink-0" />
                    <span className="font-medium text-primary">{item.name}</span>
                  </div>
                </TableCell>

                <TableCell className="text-secondary">{item.owner}</TableCell>

                <TableCell>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold ${getStatusClass(
                      item.status
                    )}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {item.status}
                  </span>
                </TableCell>

                <TableCell className="text-secondary">{item.tasks}</TableCell>

                <TableCell className="font-semibold text-primary">{item.budget}</TableCell>

                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="secondary" className="h-7 w-7 p-0 rounded-full" title="Edit">
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="secondary"
                      className="h-7 w-7 p-0 hover:text-danger rounded-full transition-colors"
                      title="Delete"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
