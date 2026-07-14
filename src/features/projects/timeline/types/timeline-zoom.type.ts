export type TimelineZoom = "DAY" | "WEEK" | "MONTH" | "QUARTER" | "YEAR";

export interface TimelineZoomOption {
  value: TimelineZoom;
  label: string;
  columnWidth: number;
}
