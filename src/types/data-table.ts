import {
  ColumnDef,
  PaginationState,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";

export interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];

  data: TData[];

  totalCount: number;

  loading?: boolean;

  pageCount?: number;

  pagination: PaginationState;

  onPaginationChange: (
    pagination: PaginationState
  ) => void;

  sorting: SortingState;

  onSortingChange: (
    sorting: SortingState
  ) => void;

  columnFilters: ColumnFiltersState;

  onColumnFiltersChange: (
    filters: ColumnFiltersState
  ) => void;

  globalFilter: string;

  onGlobalFilterChange: (
    value: string
  ) => void;
}