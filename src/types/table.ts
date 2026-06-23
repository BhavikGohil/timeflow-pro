import { ColumnDef, Row } from "@tanstack/react-table";

export interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
}

export interface BulkActionProps<TData> {
  rows: Row<TData>[];
}