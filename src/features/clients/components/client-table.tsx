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

import type { ClientDetails } from "../types/client";

import { useClients } from "../hooks/useClients";
import { useBulkDeleteClients } from "../hooks/useBulkDeleteClients";

import EditClientDialog from "./edit-client-dialog";
import ViewClientDialog from "./view-client-dialog";
import DeleteClientDialog from "./delete-client-dialog";
import { ClientBulkActions } from "./client-bulk-actions";


export function ClientTable() {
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

  const [editClient, setEditClient] = useState<ClientDetails | null>(null);

  const [viewClient, setViewClient] = useState<ClientDetails | null>(null);

  const [deleteClient, setDeleteClient] = useState<ClientDetails | null>(null);

  const currentSort = sorting[0];

  const { data, isLoading } = useClients({
    page: pagination.pageIndex + 1,

    limit: pagination.pageSize,

    search: globalFilter,

    sortBy:
      (currentSort?.id as
        | "name"
        | "contactPerson"
        | "email"
        | "phone"
        | "createdAt") ?? "createdAt",

    sortOrder:
      currentSort === undefined ? "desc" : currentSort.desc ? "desc" : "asc",
  });

  const clientColumns = columns({
    onView: (client) => setViewClient(client),

    onEdit: (client) => setEditClient(client),

    onDelete: (client) => setDeleteClient(client),
  });

  const bulkDeleteMutation = useBulkDeleteClients();

  const selectedIds = Object.keys(rowSelection).filter(
    (key) => rowSelection[key],
  );

  const clearSelection = () => setRowSelection({});

  const clients = data?.items ?? [];

  const total = data?.pagination.total ?? 0;

  return (
    <>
      <ClientBulkActions
        selectedCount={selectedIds.length}
        onDelete={() => {
          const confirmed = window.confirm(
            `Delete ${selectedIds.length} clients?`,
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
        columns={clientColumns}
        data={clients}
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

      <EditClientDialog
        clientId={editClient?.id ?? ""}
        open={!!editClient}
        onOpenChange={() => setEditClient(null)}
      />

      <ViewClientDialog
        clientId={viewClient?.id ?? ""}
        open={!!viewClient}
        onOpenChange={() => setViewClient(null)}
      />

      <DeleteClientDialog
        clientId={deleteClient?.id ?? ""}
        clientName={deleteClient?.name ?? ""}
        open={!!deleteClient}
        onOpenChange={() => setDeleteClient(null)}
      />
    </>
  );
}
