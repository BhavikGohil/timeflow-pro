"use client";

import { useState } from "react";

import { defaultBoardFilters, type BoardFilters } from "../types/board-filters";

export function useBoardFilterState() {
  const [filters, setFilters] = useState<BoardFilters>(defaultBoardFilters);

  return {
    filters,
    setFilters,
  };
}
