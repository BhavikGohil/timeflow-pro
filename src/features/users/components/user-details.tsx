"use client";

import { Badge } from "@/components/ui/badge";
import type { User } from "../types/user.type";

interface Props {
  user: User;
}

export default function UserDetails({ user }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Detail label="Employee Code" value={user.employeeCode} />

      <Detail label="Department" value={user.department?.name ?? "-"} />

      <Detail label="First Name" value={user.firstName} />

      <Detail label="Last Name" value={user.lastName} />

      <Detail label="Email" value={user.email} />

      <Detail label="Designation" value={user.designation || "-"} />

      <div>
        <p className="text-sm text-muted-foreground">Role</p>

        <Badge className="mt-1">{user.role.replaceAll("_", " ")}</Badge>
      </div>

      <div>
        <p className="text-sm text-muted-foreground">Status</p>

        <Badge
          variant={user.status === "ACTIVE" ? "default" : "secondary"}
          className="mt-1"
        >
          {user.status}
        </Badge>
      </div>

      <Detail
        label="Created"
        value={new Date(user.createdAt).toLocaleString()}
      />

      <Detail
        label="Updated"
        value={new Date(user.updatedAt).toLocaleString()}
      />
    </div>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>

      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
