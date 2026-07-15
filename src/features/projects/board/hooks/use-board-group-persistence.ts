"use client";

import { useEffect } from "react";

import type { BoardGrouping } from "../types/board-grouping";

const STORAGE_KEY = "project-board-grouping";

export function useBoardGroupPersistence(
  grouping: BoardGrouping,
  setGrouping: (grouping: BoardGrouping) => void,
) {
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as BoardGrouping | null;

    if (saved) {
      setGrouping(saved);
    }
  }, [setGrouping]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, grouping);
  }, [grouping]);
}
