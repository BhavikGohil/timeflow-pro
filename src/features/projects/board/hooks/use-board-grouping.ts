"use client";

import { useMemo } from "react";

import type { BoardColumn } from "../types/project-board";
import type {
  BoardGrouping,
  BoardGroupingResult,
} from "../types/board-grouping";

import { groupBoardBy } from "../utils/group-board-by";

interface UseBoardGroupingParams {
  columns: BoardColumn[];
  grouping: BoardGrouping;
}

export function useBoardGrouping({
  columns,
  grouping,
}: UseBoardGroupingParams): BoardGroupingResult {
  return useMemo(
    () =>
      groupBoardBy({
        columns,
        grouping,
      }),
    [columns, grouping],
  );
}
