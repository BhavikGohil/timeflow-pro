"use client";

import { Table } from "@tanstack/react-table";

import { DataTableSearch } from "./data-table-search";

import { DataTableColumnToggle } from "./data-table-column-toggle";

interface Props<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: Props<TData>) {
  return (
    <div className="flex items-center justify-between py-4">
      <DataTableSearch
        value={
          (table.getState()
            .globalFilter as string) ?? ""
        }
        onChange={(value) =>
          table.setGlobalFilter(value)
        }
      />

      <DataTableColumnToggle
        table={table}
      />
    </div>
  );
}