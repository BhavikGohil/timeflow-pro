"use client";

import { useState } from "react";

import type { TimelineZoom } from "../types/timeline-zoom.type";

export function useTimelineZoom(initialZoom: TimelineZoom = "MONTH") {
  const [zoom, setZoom] = useState<TimelineZoom>(initialZoom);

  return {
    zoom,
    setZoom,
  };
}
