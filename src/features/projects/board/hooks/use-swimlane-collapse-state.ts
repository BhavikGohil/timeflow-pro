"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "project-board-swimlane-collapse";

function getInitialState(): Record<string, boolean> {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export function useSwimlaneCollapseState() {
  const [collapsed, setCollapsed] =
    useState<Record<string, boolean>>(getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collapsed));
  }, [collapsed]);

  function isCollapsed(id: string) {
    return collapsed[id] ?? false;
  }

  function toggle(id: string) {
    setCollapsed((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  }

  return {
    isCollapsed,
    toggle,
  };
}
