import type { BoardColumn, ProjectBoardResponse } from "../types/project-board";

import { reorderColumn } from "./reorder-column";
import { reorderWithinColumn } from "./reorder-within-column";

interface MoveTaskBetweenColumnsParams {
  board: ProjectBoardResponse;
  taskId: string;
  destinationStatus: BoardColumn["id"];
  displayOrder: number;
}

export function moveTaskBetweenColumns({
  board,
  taskId,
  destinationStatus,
  displayOrder,
}: MoveTaskBetweenColumnsParams): ProjectBoardResponse {
  const sourceColumn = board.data.columns.find((column) =>
    column.tasks.some((task) => task.id === taskId),
  );

  if (!sourceColumn) {
    return board;
  }

  const movingTask = sourceColumn.tasks.find((task) => task.id === taskId);

  if (!movingTask) {
    return board;
  }

  const updatedColumns =
    sourceColumn.id === destinationStatus
      ? board.data.columns.map((column) =>
          column.id === sourceColumn.id
            ? {
                ...column,
                tasks: reorderWithinColumn(column.tasks, taskId, displayOrder),
              }
            : column,
        )
      : board.data.columns.map((column) => {
          // Remove task from source column
          if (column.id === sourceColumn.id) {
            return {
              ...column,
              tasks: reorderColumn(
                column.tasks.filter((task) => task.id !== taskId),
              ),
            };
          }

          // Insert task into destination column
          if (column.id === destinationStatus) {
            const tasks = [...column.tasks];

            const insertIndex = Math.min(
              Math.max(displayOrder, 0),
              tasks.length,
            );

            tasks.splice(insertIndex, 0, {
              ...movingTask,
              status: destinationStatus,
            });

            return {
              ...column,
              tasks: reorderColumn(tasks),
            };
          }

          return column;
        });

  return {
    ...board,
    data: {
      ...board.data,
      columns: updatedColumns,
    },
  };
}
