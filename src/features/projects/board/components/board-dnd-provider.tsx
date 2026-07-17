"use client";

import {
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import { type ReactNode, useState } from "react";

import type { BoardTask } from "../types/project-board";

import { BoardDragOverlay } from "./board-drag-overlay";

interface BoardDndProviderProps {
  children: ReactNode;

  tasks: BoardTask[];

  onDragEnd: (event: DragEndEvent) => void;

  onTaskClick?: (task: BoardTask) => void;
}

export function BoardDndProvider({
  children,
  tasks,
  onDragEnd,
  onTaskClick,
}: BoardDndProviderProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
  );

  const [activeTask, setActiveTask] = useState<BoardTask | null>(null);

  function handleDragStart(event: DragStartEvent) {
    const task = tasks.find((item) => item.id === event.active.id);

    setActiveTask(task ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveTask(null);

    onDragEnd(event);
  }

  function handleDragCancel() {
    setActiveTask(null);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {children}

      <BoardDragOverlay task={activeTask} onTaskClick={onTaskClick} />
    </DndContext>
  );
}
