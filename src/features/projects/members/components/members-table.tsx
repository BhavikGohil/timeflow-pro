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

import type { ProjectMember } from "../types/member.type";

import { columns } from "../columns";

import EditMemberDialog from "./edit-member-dialog";
import DeleteMemberDialog from "./delete-member-dialog";
import { MemberBulkActions } from "./member-bulk-actions";
import { useRemoveMember } from "../hooks/use-remove-member";

interface Props {
  members: ProjectMember[];
}

export default function MembersTable({ members }: Props) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const [editMember, setEditMember] = useState<ProjectMember | null>(null);

  const [deleteMember, setDeleteMember] = useState<ProjectMember | null>(null);
  const removeMemberMutation = useRemoveMember();
  const memberColumns = columns({
    onEdit: (member) => setEditMember(member),
    onDelete: (member) => setDeleteMember(member),
  });
  const selectedMembers = members.filter((member) => rowSelection[member.id]);

  return (
    <>
      <MemberBulkActions
        selectedCount={selectedMembers.length}
        onDelete={async () => {
          if (selectedMembers.length === 0) return;

          const confirmed = window.confirm(
            `Remove ${selectedMembers.length} member${
              selectedMembers.length > 1 ? "s" : ""
            }?`,
          );

          if (!confirmed) return;

          try {
            await Promise.all(
              selectedMembers.map((member) =>
                removeMemberMutation.mutateAsync({
                  projectId: member.projectId,
                  memberId: member.id,
                }),
              ),
            );

            setRowSelection({});
          } catch (error) {
            console.error(error);
          }
        }}
      />

      <DataTable
        columns={memberColumns}
        data={members}
        loading={false}
        totalCount={members.length}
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

      <EditMemberDialog
        member={editMember}
        open={!!editMember}
        onOpenChange={() => setEditMember(null)}
      />

      <DeleteMemberDialog
        member={deleteMember}
        open={!!deleteMember}
        onOpenChange={() => setDeleteMember(null)}
      />
    </>
  );
}
