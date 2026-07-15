"use client";

import { useCallback } from "react";

import type { DragEndEvent } from "@dnd-kit/core";
import { TaskStatus } from "@prisma/client";

import type { BoardColumn } from "../types/project-board";
import { handleBoardDragEnd } from "../utils/handle-board-drag-end";

interface UseBoardDndProps {
  columns: BoardColumn[];

  onTaskMove: (
    taskId: string,
    status: TaskStatus,
    displayOrder: number,
  ) => void;
}

export function useBoardDnd({ columns, onTaskMove }: UseBoardDndProps) {
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const result = handleBoardDragEnd({
        event,
        columns,
      });

      if (!result) {
        return;
      }

      onTaskMove(result.taskId, result.destinationStatus, result.displayOrder);
    },
    [columns, onTaskMove],
  );

  return {
    handleDragEnd,
  };
}
