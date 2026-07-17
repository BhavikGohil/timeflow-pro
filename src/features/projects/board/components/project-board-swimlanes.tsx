"use client";

import { Fragment } from "react";

import type { BoardTask, BoardColumn } from "../types/project-board";
import type { BoardGrouping } from "../types/board-grouping";

import { useBoardGrouping } from "../hooks/use-board-grouping";
import { useSwimlaneCollapseState } from "../hooks/use-swimlane-collapse-state";

import { SwimlaneGroup } from "./swimlane-group";

interface ProjectBoardSwimlanesProps {
  projectId: string;
  columns: BoardColumn[];
  grouping: BoardGrouping;
  onTaskClick?: (task: BoardTask) => void;
}
export function ProjectBoardSwimlanes({
  projectId,
  columns,
  grouping,
  onTaskClick,
}: ProjectBoardSwimlanesProps) {
  const { swimlanes } = useBoardGrouping({
    columns,
    grouping,
  });

  const { isCollapsed, toggle } = useSwimlaneCollapseState();

  return (
    <div className="space-y-8 overflow-x-auto overflow-y-hidden pb-2">
      {swimlanes.map((lane, index) => (
        <Fragment key={lane.id}>
          {index > 0 && (
            <div className="border-t border-dashed border-muted-foreground/20" />
          )}

          <SwimlaneGroup
            projectId={projectId}
            lane={lane}
            collapsed={isCollapsed(lane.id)}
            onToggle={() => toggle(lane.id)}
            onTaskClick={onTaskClick}
          />
        </Fragment>
      ))}
    </div>
  );
}
