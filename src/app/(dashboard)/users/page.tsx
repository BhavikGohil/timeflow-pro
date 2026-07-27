"use client";
import { PermissionGuard } from "@/components/auth/permission-guard";
import { UserFilters } from "@/features/users/components/user-filters";
import UserFormDialog from "@/features/users/components/user-form-dialog";
import { UserTable } from "@/features/users/components/user-table";
import { permissions } from "@/lib/permissions";
import { useState } from "react";
import { useCurrentUser } from "@/features/users/hooks/use-current-user";
import { Button } from "@/components/ui/button";

export default function UsersPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const user = useCurrentUser();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="text-muted-foreground">Manage organization users.</p>
        </div>
        <PermissionGuard
          role={user.role!}
          allowedRoles={permissions.users.create}
        >
          <Button onClick={() => setCreateOpen(true)}>Create User</Button>
        </PermissionGuard>
      </div>
      <UserFilters />
      <UserTable />
      <UserFormDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
