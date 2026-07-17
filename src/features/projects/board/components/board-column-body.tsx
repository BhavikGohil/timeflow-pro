"use client";

import type { BoardTask } from "../types/project-board";

import { BoardEmpty } from "./board-empty";
import { SortableTaskCard } from "./sortable-task-card";

interface Props {
  tasks: BoardTask[];
  onTaskClick?: (task: BoardTask) => void;
}

export function BoardColumnBody({
  tasks,
  onTaskClick,
}: Props) {
  if (tasks.length === 0) {
    return (
      <div className="p-4">
        <BoardEmpty />
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4">
      {tasks.map((task) => (
        <SortableTaskCard
          key={task.id}
          task={task}
          onTaskClick={onTaskClick}
        />
      ))}
    </div>
  );
}