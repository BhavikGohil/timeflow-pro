"use client";

import { useState } from "react";
import { TaskStatus } from "@prisma/client";

import { useProjectBoard } from "../hooks/use-project-board";
import { useUpdateTaskStatus } from "../hooks/use-update-task-status";

import { useBoardGroupingState } from "../hooks/use-board-grouping-state";
import { useBoardGroupPersistence } from "../hooks/use-board-group-persistence";
import { useBoardSearchState } from "../hooks/use-board-search-state";
import { useBoardFilterState } from "../hooks/use-board-filter-state";

import { useBoardSearch } from "../hooks/use-board-search";
import { useBoardFilters } from "../hooks/use-board-filters";

import { BoardHeader } from "./board-header";
import { BoardSkeleton } from "./board-skeleton";
import { BoardToolbar } from "./board-toolbar";
import { BoardDragContext } from "./board-drag-context";
import { ProjectBoardSwimlanes } from "./project-board-swimlanes";
import { EditTaskSheet } from "./edit-task-sheet";

import type { BoardTask } from "../types/project-board";

interface Props {
  projectId: string;
}

export function ProjectBoard({ projectId }: Props) {
  const updateTask = useUpdateTaskStatus();

  const { grouping, setGrouping } = useBoardGroupingState();

  const { search, setSearch } = useBoardSearchState();

  const { filters, setFilters } = useBoardFilterState();

  useBoardGroupPersistence(grouping, setGrouping);

  const [selectedTask, setSelectedTask] = useState<BoardTask | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);

  const { data, isLoading, error } = useProjectBoard(projectId);

  // Always provide hooks with safe values
  const columns = data?.data?.columns ?? [];

  const searchedColumns = useBoardSearch({
    columns,
    search,
  });

  const filteredColumns = useBoardFilters({
    columns: searchedColumns,
    filters,
  });

  if (isLoading) {
    return <BoardSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="rounded-lg border p-6 text-destructive">
        Unable to load board.
      </div>
    );
  }

  function handleEditTask(task: BoardTask) {
    setSelectedTask(task);
    setIsEditOpen(true);
  }

  function handleTaskMove(
    taskId: string,
    status: TaskStatus,
    displayOrder: number,
  ) {
    updateTask.mutate({
      taskId,
      projectId,
      status,
      displayOrder,
    });
  }

  const assignees = Array.from(
    new Map(
      columns
        .flatMap((column) => column.tasks)
        .filter((task) => task.assignee)
        .map((task) => [
          task.assignee!.id,
          {
            id: task.assignee!.id,
            name: [task.assignee!.firstName, task.assignee!.lastName]
              .filter(Boolean)
              .join(" "),
          },
        ]),
    ).values(),
  );

  return (
   <div className="flex h-full flex-col space-y-6 overflow-hidden">
      <BoardHeader
        title="Project Board"
        taskCount={columns.reduce(
          (total, column) => total + column.tasks.length,
          0,
        )}
      />

      <BoardToolbar
        grouping={grouping}
        onGroupingChange={setGrouping}
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        assignees={assignees}
        onFiltersChange={setFilters}
      />

      <BoardDragContext columns={filteredColumns} onTaskMove={handleTaskMove}>
        <ProjectBoardSwimlanes
          projectId={projectId}
          columns={filteredColumns}
          grouping={grouping}
          onTaskClick={handleEditTask}
        />
      </BoardDragContext>

      {selectedTask && (
        <EditTaskSheet
          projectId={projectId}
          task={selectedTask}
          open={isEditOpen}
          onOpenChange={(open) => {
            setIsEditOpen(open);

            if (!open) {
              setSelectedTask(null);
            }
          }}
        />
      )}
    </div>
  );
}
