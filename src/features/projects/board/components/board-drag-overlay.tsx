"use client";

import { DragOverlay } from "@dnd-kit/core";

import type { BoardTask } from "../types/project-board";

import { TaskCard } from "./task-card";

interface BoardDragOverlayProps {
  task: BoardTask | null;
  onTaskClick?: (task: BoardTask) => void;
}

export function BoardDragOverlay({ task, onTaskClick }: BoardDragOverlayProps) {
  return (
    <DragOverlay>
      {task ? (
        <div className="w-80 rotate-2 opacity-90 shadow-xl">
          <TaskCard task={task} onClick={onTaskClick} />
        </div>
      ) : null}
    </DragOverlay>
  );
}
