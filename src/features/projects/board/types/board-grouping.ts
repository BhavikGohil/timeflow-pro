import type { BoardColumn, BoardTask } from "./project-board";

export type BoardGrouping = "none" | "assignee" | "priority";

export interface Swimlane {
  id: string;
  title: string;
  columns: BoardColumn[];
}

export interface BoardGroupingResult {
  grouping: BoardGrouping;
  swimlanes: Swimlane[];
}

export interface GroupBoardByParams {
  columns: BoardColumn[];
  grouping: BoardGrouping;
}

export interface TaskGroup {
  id: string;
  title: string;
  tasks: BoardTask[];
}
