"use client";

import { Table } from "@tanstack/react-table";

import { DataTableSearch } from "./data-table-search";

import { DataTableColumnToggle } from "./data-table-column-toggle";
import { useState } from "react";
import { Button } from "../ui/button";
import UserFormDialog from "@/features/users/components/user-form-dialog";
import { PermissionGuard } from "../auth/permission-guard";
import { permissions } from "@/lib/auth/permissions";
import { useCurrentUser } from "@/features/users/hooks/use-current-user";

interface Props<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({ table }: Props<TData>) {
  const [createOpen, setCreateOpen] = useState(false);
  const user = useCurrentUser();
  return (
    <div className="flex items-center justify-between py-4">
      <DataTableSearch
        value={(table.getState().globalFilter as string) ?? ""}
        onChange={(value) => table.setGlobalFilter(value)}
      />
      <PermissionGuard role={user.role} allowedRoles={permissions.users.create}>
        <Button onClick={() => setCreateOpen(true)}>Create User</Button>
      </PermissionGuard>
      <UserFormDialog open={createOpen} onOpenChange={setCreateOpen} />
      <DataTableColumnToggle table={table} />
    </div>
  );
}
