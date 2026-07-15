"use client";

import { useMemo } from "react";
import type { BoardColumn } from "../types/project-board";
import { BoardDndProvider } from "./board-dnd-provider";
import { TaskStatus } from "@prisma/client";
import { useBoardDnd } from "../hooks/use-board-dnd";

interface BoardDragContextProps {
  columns: BoardColumn[];

  children: React.ReactNode;

  onTaskMove: (
    taskId: string,
    status: TaskStatus,
    displayOrder: number,
  ) => void;
}

export function BoardDragContext({
  columns,
  children,
  onTaskMove,
}: BoardDragContextProps) {
  const tasks = useMemo(
    () => columns.flatMap((column) => column.tasks),
    [columns],
  );
  const { handleDragEnd } = useBoardDnd({
    columns,
    onTaskMove,
  });

  return (
    <BoardDndProvider tasks={tasks} onDragEnd={handleDragEnd}>
      {children}
    </BoardDndProvider>
  );
}
