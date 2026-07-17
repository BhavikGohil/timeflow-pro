import type { BoardColumn } from "../types/project-board";

import { getWipLimit } from "./get-wip-limit";

export type WipState = "normal" | "warning" | "exceeded";

export function getWipState(column: BoardColumn): WipState {
  const limit = getWipLimit(column.id);

  if (limit === Number.MAX_SAFE_INTEGER) {
    return "normal";
  }

  const ratio = column.tasks.length / limit;

  if (ratio >= 1) {
    return "exceeded";
  }

  if (ratio >= 0.8) {
    return "warning";
  }

  return "normal";
}
