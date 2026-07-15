"use client";

import type { BoardTask } from "../types/project-board";

import { BoardEmpty } from "./board-empty";
import { SortableTaskCard } from "./sortable-task-card";

interface Props {
  tasks: BoardTask[];
}

export function BoardColumnBody({ tasks }: Props) {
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
        <SortableTaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
