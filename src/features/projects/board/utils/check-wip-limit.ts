import type { BoardColumn } from "../types/project-board";

export interface WipLimitResult {
  exceeded: boolean;
  current: number;
  limit: number;
}

export function checkWipLimit(
  column: BoardColumn,
  limit?: number,
): WipLimitResult {
  const current = column.tasks.length;

  const max = limit ?? Number.MAX_SAFE_INTEGER;

  return {
    current,
    limit: max,
    exceeded: current > max,
  };
}
