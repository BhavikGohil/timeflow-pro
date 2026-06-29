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

import { useBulkDeleteDepartments } from "../hooks/useBulkDeleteDepartments";

import type { Department } from "../types/department";

import DepartmentEditDialog from "./EditDepartmentDialog";
import DepartmentViewDialog from "./ViewDepartmentDialog";
import { DepartmentBulkActions } from "./department-bulk-actions";
import { useDepartments } from "../hooks/useDepartments";
import DepartmentDeleteDialog from "./DeleteDepartmentDialog";

export function DepartmentTable() {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    createdAt: false,
  });

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const [editDepartment, setEditDepartment] = useState<Department | null>(null);

  const [deleteDepartment, setDeleteDepartment] = useState<Department | null>(
    null,
  );

  const [viewDepartment, setViewDepartment] = useState<Department | null>(null);

  const currentSort = sorting[0];

  const { data, isLoading } = useDepartments({
    page: pagination.pageIndex + 1,

    limit: pagination.pageSize,

    search: globalFilter,

    sortBy:
      (currentSort?.id as "name" | "code" | "createdAt" | "updatedAt") ??
      "createdAt",

    sortOrder:
      currentSort === undefined ? "desc" : currentSort.desc ? "desc" : "asc",
  });

  const departmentColumns = columns({
    onView: (department) => {
      setViewDepartment(department);
    },

    onEdit: (department) => {
      setEditDepartment(department);
    },

    onDelete: (department) => {
      setDeleteDepartment(department);
    },
  });

  const bulkDeleteMutation = useBulkDeleteDepartments();

  const selectedIds = Object.keys(rowSelection).filter(
    (key) => rowSelection[key],
  );

  const clearSelection = () => setRowSelection({});

  const departments = data?.items ?? [];
  const total = data?.pagination.total ?? 0;

  return (
    <>
      <DepartmentBulkActions
        selectedCount={selectedIds.length}
        onDelete={() => {
          const confirmed = window.confirm(
            `Delete ${selectedIds.length} departments?`,
          );

          if (!confirmed) return;

          bulkDeleteMutation.mutate(
            {
              ids: selectedIds,
            },
            {
              onSuccess: clearSelection,
            },
          );
        }}
      />

      <DataTable
        columns={departmentColumns}
        data={departments}
        loading={isLoading}
        totalCount={total}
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

      <DepartmentEditDialog
        id={editDepartment?.id}
        open={!!editDepartment}
        onOpenChange={() => setEditDepartment(null)}
      />

      <DepartmentDeleteDialog
        id={deleteDepartment?.id}
        open={!!deleteDepartment}
        onOpenChange={() => setDeleteDepartment(null)}
      />

      <DepartmentViewDialog
        id={viewDepartment?.id}
        open={!!viewDepartment}
        onOpenChange={() => setViewDepartment(null)}
      />
    </>
  );
}
