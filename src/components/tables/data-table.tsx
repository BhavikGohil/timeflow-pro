"use client";
// "use no memo";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTableToolbar } from "./data-table-toolbar";
import { DataTablePagination } from "./data-table-pagination";
import { EmptyState } from "@/states/empty-state";
import { LoadingState } from "@/states/loading-state";
import {
  ColumnDef,
  PaginationState,
  OnChangeFn,
  SortingState,
  ColumnFiltersState,
  useReactTable,
  getCoreRowModel,
  flexRender,
  VisibilityState,
  RowSelectionState,
} from "@tanstack/react-table";

interface Props<TData> {
  columns: ColumnDef<TData>[];

  data: TData[];

  loading: boolean;

  totalCount: number;

  pagination: PaginationState;

  onPaginationChange: OnChangeFn<PaginationState>;

  sorting: SortingState;

  onSortingChange: OnChangeFn<SortingState>;

  columnFilters: ColumnFiltersState;

  onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;

  columnVisibility: VisibilityState;
  onColumnVisibilityChange: OnChangeFn<VisibilityState>;

  globalFilter: string;

  onGlobalFilterChange: (value: string) => void;
  rowSelection: RowSelectionState;

  onRowSelectionChange: OnChangeFn<RowSelectionState>;
}

export function DataTable<
  TData extends { id: string }
>({
  columns,
  data,
  loading,
  totalCount,
  pagination,
  onPaginationChange,
  sorting,
  onSortingChange,
  columnFilters,
  onColumnFiltersChange,
  globalFilter,
  onGlobalFilterChange,
  columnVisibility,
  onColumnVisibilityChange,
  rowSelection,
  onRowSelectionChange,
}: Props<TData>) {
  const table = useReactTable({
    data,
    columns,
   getRowId: (row) => row.id,
    pageCount: Math.ceil(totalCount / pagination.pageSize),

    state: {
      pagination,
      sorting,
      columnFilters,
      columnVisibility,
      globalFilter,
      rowSelection,
    },

    manualPagination: true,

    manualSorting: true,

    manualFiltering: true,

    enableRowSelection: true,
    onRowSelectionChange,
    onPaginationChange,

    onSortingChange,

    onColumnFiltersChange,
    onColumnVisibilityChange,

    onGlobalFilterChange,

    getCoreRowModel: getCoreRowModel(),
  });

  if (loading) return <LoadingState />;

  if (!data.length)
    return (
      <EmptyState title="No Data Found" description="Try adjusting filters." />
    );

  return (
    <>
      <DataTableToolbar table={table} />

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination table={table} />
    </>
  );
}
