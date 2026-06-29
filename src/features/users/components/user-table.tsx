"use client";

import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";

import { columns } from "../columns";
import { useUsers } from "../hooks/use-users";
import { useUserFilters } from "../hooks/use-user-filters";

import UserDeleteDialog from "./user-delete-dialog";
import UserEditDialog from "./user-edit-dialog";
import UserViewDialog from "./user-view-dialog";

import type { User } from "../types/user.type";
import { UserBulkActions } from "./user-bulk-actions";
import { useBulkDeleteUsers } from "../hooks/use-bulk-delete-users";
import { useBulkUpdateUserStatus } from "../hooks/use-bulk-update-user-status";
import { UserStatus } from "@prisma/client";
import { exportUsersCsv, exportUsersExcel } from "../utils/export-users";
import { UserExportActions } from "./user-export-actions";

export function UserTable() {
  const filters = useUserFilters();

  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [editUser, setEditUser] = useState<User | null>(null);

  const [deleteUser, setDeleteUser] = useState<User | null>(null);

  const [viewUser, setViewUser] = useState<User | null>(null);
  const currentSort = sorting[0];
  const { data, isLoading } = useUsers({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    search: filters.search || globalFilter,
    role: filters.role,
    status: filters.status,
    departmentName: filters.departmentName,
    createdFrom: filters.createdFrom,
    createdTo: filters.createdTo,
    sortBy: currentSort?.id ?? "createdAt",
    sortOrder:
      currentSort === undefined ? "desc" : currentSort.desc ? "desc" : "asc",
  });

  const userColumns = columns({
    onView: (user) => {
      setViewUser(user);
    },

    onEdit: (user) => {
      setEditUser(user);
    },

    onDelete: (user) => {
      setDeleteUser(user);
    },
  });
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    createdAt: false,
  });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const selectedIds = Object.keys(rowSelection).filter(
    (key) => rowSelection[key],
  );
  const bulkDeleteMutation = useBulkDeleteUsers();
  const bulkStatusMutation = useBulkUpdateUserStatus();
  const clearSelection = () => setRowSelection({});
  const selectedUsers = (data?.users ?? []).filter(
    (user: User) => rowSelection[user.id],
  );
  return (
    <>
      <UserBulkActions
        selectedCount={selectedIds.length}
        onActivate={() => {
          bulkStatusMutation.mutate(
            {
              ids: selectedIds,
              status: UserStatus.ACTIVE,
            },
            {
              onSuccess: clearSelection,
            },
          );
        }}
        onDeactivate={() => {
          bulkStatusMutation.mutate(
            {
              ids: selectedIds,
              status: UserStatus.INACTIVE,
            },
            {
              onSuccess: clearSelection,
            },
          );
        }}
        onDelete={() => {
          const confirmed = window.confirm(
            `Delete ${selectedIds.length} users?`,
          );

          if (!confirmed) return;

          bulkDeleteMutation.mutate(selectedIds, {
            onSuccess: clearSelection,
          });
        }}
      />
      <UserExportActions
        onCsv={() =>
          exportUsersCsv(
            selectedUsers.length ? selectedUsers : (data?.users ?? []),
          )
        }
        onExcel={() =>
          exportUsersExcel(
            selectedUsers.length ? selectedUsers : (data?.users ?? []),
          )
        }
      />
      <DataTable
        columns={userColumns}
        data={data?.users ?? []}
        loading={isLoading}
        totalCount={data?.total ?? 0}
        pagination={pagination}
        onPaginationChange={setPagination}
        sorting={sorting}
        onSortingChange={setSorting}
        columnFilters={columnFilters}
        onColumnFiltersChange={setColumnFilters}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={setColumnVisibility}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
      <UserEditDialog
        id={editUser?.id}
        open={!!editUser}
        onOpenChange={() => setEditUser(null)}
      />

      <UserDeleteDialog
        id={deleteUser?.id}
        open={!!deleteUser}
        onOpenChange={() => setDeleteUser(null)}
      />

      <UserViewDialog
        id={viewUser?.id}
        open={!!viewUser}
        onOpenChange={() => setViewUser(null)}
      />
    </>
  );
}
