"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { UserRole, UserStatus } from "@prisma/client";

import { useUserFilters } from "../hooks/use-user-filters";

export function UserFilters() {
  const {
    search,
    role,
    status,
    departmentId,
    createdFrom,
    createdTo,
    setFilters,
    clearFilters,
  } = useUserFilters();

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Search */}
        <div className="space-y-2">
          <Label>Search</Label>

          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setFilters({
                search: e.target.value,
              })
            }
          />
        </div>

        {/* Department */}
        <div className="space-y-2">
          <Label>Department</Label>

          <Input
            placeholder="Department Id"
            value={departmentId ?? ""}
            onChange={(e) =>
              setFilters({
                departmentId: e.target.value || undefined,
              })
            }
          />
        </div>

        {/* Role */}
        <div className="space-y-2">
          <Label>Role</Label>

          <select
            className="w-full rounded-md border px-3 py-2"
            value={role ?? ""}
            onChange={(e) =>
              setFilters({
                role: e.target.value || undefined,
              })
            }
          >
            <option value="">All Roles</option>

            {Object.values(UserRole).map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <Label>Status</Label>

          <select
            className="w-full rounded-md border px-3 py-2"
            value={status ?? ""}
            onChange={(e) =>
              setFilters({
                status: e.target.value || undefined,
              })
            }
          >
            <option value="">All Statuses</option>

            {Object.values(UserStatus).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* From Date */}
        <div className="space-y-2">
          <Label>Created From</Label>

          <Input
            type="date"
            value={createdFrom ?? ""}
            onChange={(e) =>
              setFilters({
                createdFrom: e.target.value || undefined,
              })
            }
          />
        </div>

        {/* To Date */}
        <div className="space-y-2">
          <Label>Created To</Label>

          <Input
            type="date"
            value={createdTo ?? ""}
            onChange={(e) =>
              setFilters({
                createdTo: e.target.value || undefined,
              })
            }
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={clearFilters}
          className="rounded-md border px-4 py-2 text-sm"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
