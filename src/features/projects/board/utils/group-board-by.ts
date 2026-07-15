import type { BoardColumn, BoardTask } from "../types/project-board";

import type {
  BoardGroupingResult,
  GroupBoardByParams,
  Swimlane,
} from "../types/board-grouping";

function cloneColumns(columns: BoardColumn[]): BoardColumn[] {
  return columns.map((column) => ({
    ...column,
    tasks: [...column.tasks],
  }));
}

function getAssignee(task: BoardTask) {
  if (!task.assignee) {
    return {
      id: "unassigned",
      title: "Unassigned",
    };
  }

  return {
    id: task.assignee.id,
    title: task.assignee.firstName + " " + task.assignee.lastName,
  };
}

function getPriority(task: BoardTask) {
  return {
    id: task.priority,
    title: task.priority.replaceAll("_", " "),
  };
}

function createEmptyColumns(columns: BoardColumn[]): BoardColumn[] {
  return columns.map((column) => ({
    ...column,
    tasks: [],
  }));
}

export function groupBoardBy({
  columns,
  grouping,
}: GroupBoardByParams): BoardGroupingResult {
  if (grouping === "none") {
    return {
      grouping,
      swimlanes: [
        {
          id: "default",
          title: "",
          columns: cloneColumns(columns),
        },
      ],
    };
  }

  const lanes = new Map<string, Swimlane>();

  columns.forEach((column) => {
    column.tasks.forEach((task) => {
      const group =
        grouping === "assignee" ? getAssignee(task) : getPriority(task);

      if (!lanes.has(group.id)) {
        lanes.set(group.id, {
          id: group.id,
          title: group.title,
          columns: createEmptyColumns(columns),
        });
      }

      const lane = lanes.get(group.id)!;

      const laneColumn = lane.columns.find((item) => item.id === column.id);

      laneColumn?.tasks.push(task);
    });
  });

  return {
    grouping,
    swimlanes: [...lanes.values()],
  };
}
