"use client";

import { useState } from "react";

import type { BoardGrouping } from "../types/board-grouping";

export function useBoardGroupingState(initial: BoardGrouping = "none") {
  const [grouping, setGrouping] = useState<BoardGrouping>(initial);

  return {
    grouping,
    setGrouping,
  };
}
