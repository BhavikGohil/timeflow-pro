import type { ChartConfig } from "@/components/ui/chart";

export const completionTrendChartConfig = {
  createdTasks: {
    label: "Created Tasks",
    color: "hsl(var(--chart-1))",
  },

  completedTasks: {
    label: "Completed Tasks",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;