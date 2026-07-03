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



import type { Project } from "../types/project.type";

import { useProjects } from "../hooks/use-projects";
import { useArchiveProject } from "../hooks/use-archive-project";

import { columns } from "../columns";
import { ProjectBulkActions } from "./project-bulk-actions";
import EditProjectDialog from "./edit-project-dialog";
import ViewProjectDialog from "./view-project-dialog";
import DeleteProjectDialog from "./delete-project-dialog";

export function ProjectTable() {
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

  const [editProject, setEditProject] = useState<Project | null>(null);

  const [viewProject, setViewProject] = useState<Project | null>(null);

  const [deleteProject, setDeleteProject] = useState<Project | null>(null);

  const currentSort = sorting[0];

  const { data, isLoading } = useProjects({
    page: pagination.pageIndex + 1,

    limit: pagination.pageSize,

    search: globalFilter,

    sortBy:
      (currentSort?.id as
        | "projectCode"
        | "name"
        | "status"
        | "budget"
        | "estimatedHours"
        | "createdAt") ?? "createdAt",

    sortOrder:
      currentSort === undefined ? "desc" : currentSort.desc ? "desc" : "asc",
  });

  const projectColumns = columns({
    onView: (project) => setViewProject(project),

    onEdit: (project) => setEditProject(project),

    onDelete: (project) => setDeleteProject(project),
  });

  const archiveMutation = useArchiveProject();

  const selectedIds = Object.keys(rowSelection).filter(
    (key) => rowSelection[key],
  );

  const clearSelection = () => setRowSelection({});

  const projects = data?.items ?? [];

  const total = data?.pagination.total ?? 0;

  return (
    <>
      <ProjectBulkActions
        selectedCount={selectedIds.length}
        onArchive={() => {
          const confirmed = window.confirm(
            `Archive ${selectedIds.length} projects?`,
          );

          if (!confirmed) return;

          Promise.all(
            selectedIds.map((id) => archiveMutation.mutateAsync(id)),
          ).then(clearSelection);
        }}
      />

      <DataTable
        columns={projectColumns}
        data={projects}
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

      <EditProjectDialog
        projectId={editProject?.id ?? ""}
        open={!!editProject}
        onOpenChange={() => setEditProject(null)}
      />

      <ViewProjectDialog
        projectId={viewProject?.id ?? ""}
        open={!!viewProject}
        onOpenChange={() => setViewProject(null)}
      />

      <DeleteProjectDialog
        projectId={deleteProject?.id ?? ""}
        projectName={deleteProject?.name ?? ""}
        open={!!deleteProject}
        onOpenChange={() => setDeleteProject(null)}
      />
    </>
  );
}
