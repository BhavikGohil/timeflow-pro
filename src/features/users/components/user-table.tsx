"use client";

import { useUsers } from "../hooks/use-users";
import { columns } from "../columns";
import { DataTable } from "@/components/tables/data-table";

import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

import UserDeleteDialog from "./user-delete-dialog";
import UserEditDialog from "./user-edit-dialog";

import type { User } from "../types/user.type";
import UserViewDialog from "./user-view-dialog";
import { useUserFilters } from "../hooks/use-user-filters";

export function UserTable() {
  const filters = useUserFilters();

  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data, isLoading } = useUsers({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    search: filters.search || globalFilter,
    role: filters.role,
    status: filters.status,
    departmentId: filters.departmentId,
    createdFrom: filters.createdFrom,
    createdTo: filters.createdTo,
  });

  const [editUser, setEditUser] = useState<User | null>(null);

  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);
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
  console.log("userColumns", userColumns);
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
