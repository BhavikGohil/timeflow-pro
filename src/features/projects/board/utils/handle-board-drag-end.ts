import type { DragEndEvent } from "@dnd-kit/core";
import { TaskStatus } from "@prisma/client";
import type { BoardColumn } from "../types/project-board";
import { getDropPosition } from "./get-drop-position";

export interface BoardDragResult {
  taskId: string;
  sourceStatus: TaskStatus;
  destinationStatus: TaskStatus;
  displayOrder: number;
}

interface HandleBoardDragEndParams {
  event: DragEndEvent;
  columns: BoardColumn[];
}

export function handleBoardDragEnd({
  event,
  columns,
}: HandleBoardDragEndParams): BoardDragResult | null {
  const { active, over } = event;

  if (!over) {
    return null;
  }

  const allTasks = columns.flatMap((column) => column.tasks);

  const activeTask = allTasks.find((task) => task.id === active.id);

  if (!activeTask) {
    return null;
  }

  const destinationColumn = columns.find(
    (column) =>
      column.id === over.id || column.tasks.some((task) => task.id === over.id),
  );

  if (!destinationColumn) {
    return null;
  }

  const displayOrder = getDropPosition(
    destinationColumn.tasks,
    String(over.id),
  );

  return {
    taskId: activeTask.id,

    sourceStatus: activeTask.status,

    destinationStatus: destinationColumn.id,

    displayOrder,
  };
}
