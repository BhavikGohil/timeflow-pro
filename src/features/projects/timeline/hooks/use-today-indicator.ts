"use client";

import { useMemo } from "react";

import type { TimelineZoom } from "../types/timeline-zoom.type";

import { calculateTodayPosition } from "../lib/calculate-today-position";

export function useTodayIndicator(startDate: Date, zoom: TimelineZoom) {
  const position = useMemo(
    () => calculateTodayPosition(startDate, zoom),
    [startDate, zoom],
  );

  return {
    position,
    today: new Date(),
  };
}
