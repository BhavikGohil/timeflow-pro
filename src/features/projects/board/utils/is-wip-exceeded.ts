import type { BoardColumn } from "../types/project-board";

import { getWipLimit } from "./get-wip-limit";

export function isWipExceeded(column: BoardColumn) {
  return column.tasks.length > getWipLimit(column.id);
}
