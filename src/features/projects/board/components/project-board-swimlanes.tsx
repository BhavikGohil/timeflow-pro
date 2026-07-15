"use client";

import type { BoardColumn } from "../types/project-board";
import type { BoardGrouping } from "../types/board-grouping";

import { useBoardGrouping } from "../hooks/use-board-grouping";

import { SwimlaneGroup } from "./swimlane-group";

interface ProjectBoardSwimlanesProps {
  columns: BoardColumn[];
  grouping: BoardGrouping;
}

export function ProjectBoardSwimlanes({
  columns,
  grouping,
}: ProjectBoardSwimlanesProps) {
  const { swimlanes } = useBoardGrouping({
    columns,
    grouping,
  });

  return (
    <div className="space-y-8">
      {swimlanes.map((lane) => (
        <SwimlaneGroup key={lane.id} lane={lane} />
      ))}
    </div>
  );
}
