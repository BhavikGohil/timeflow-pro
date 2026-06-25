"use client";

import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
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
    departmentId: filters.departmentId,
    createdFrom: filters.createdFrom,
    createdTo: filters.createdTo,
    sortBy: currentSort?.id,
    sortOrder: currentSort?.desc ? "desc" : "asc",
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
  return (
    <>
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
