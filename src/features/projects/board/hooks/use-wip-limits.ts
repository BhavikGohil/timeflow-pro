"use client";

import { useCallback, useMemo, useState } from "react";

import { TaskStatus } from "@prisma/client";

export type WipLimits = Partial<Record<TaskStatus, number>>;

const DEFAULT_LIMITS: WipLimits = {
  [TaskStatus.TODO]: 20,
  [TaskStatus.IN_PROGRESS]: 8,
  [TaskStatus.IN_REVIEW]: 6,
  [TaskStatus.BLOCKED]: 5,
  [TaskStatus.COMPLETED]: 999,
  [TaskStatus.CANCELLED]: 999,
};

export function useWipLimits() {
  const [limits, setLimits] = useState<WipLimits>(DEFAULT_LIMITS);

  const getLimit = useCallback(
    (status: TaskStatus) => limits[status] ?? 999,
    [limits],
  );

  const updateLimit = useCallback((status: TaskStatus, value: number) => {
    setLimits((previous) => ({
      ...previous,
      [status]: value,
    }));
  }, []);

  const resetLimits = useCallback(() => {
    setLimits(DEFAULT_LIMITS);
  }, []);

  return useMemo(
    () => ({
      limits,
      getLimit,
      updateLimit,
      resetLimits,
    }),
    [limits, getLimit, updateLimit, resetLimits],
  );
}
