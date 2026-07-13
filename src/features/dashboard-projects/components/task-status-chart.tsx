"use client";

import { Pie, PieChart } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTaskStatusChart } from "../hooks/use-task-status-chart";
import { TaskStatusEmptyState } from "./task-status-empty-state";
import { TaskStatusSkeleton } from "./task-status-skeleton";
import { TaskStatusSummaryCards } from "./task-status-summary-cards";

const chartConfig = {
  TODO: {
    label: "Todo",
    color: "hsl(var(--chart-1))",
  },

  IN_PROGRESS: {
    label: "In Progress",
    color: "hsl(var(--chart-2))",
  },

  IN_REVIEW: {
    label: "In Review",
    color: "hsl(var(--chart-3))",
  },

  BLOCKED: {
    label: "Blocked",
    color: "hsl(var(--chart-4))",
  },

  COMPLETED: {
    label: "Completed",
    color: "hsl(var(--chart-5))",
  },

  CANCELLED: {
    label: "Cancelled",
    color: "hsl(var(--muted))",
  },
};

export function TaskStatusChart() {
  const { data, isLoading } = useTaskStatusChart();

  if (isLoading) {
    return <TaskStatusSkeleton />;
  }

  if (!data || data.totalTasks === 0) {
    return <TaskStatusEmptyState />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Status Breakdown</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <ChartContainer
            config={chartConfig}
            className="h-[320px] w-full max-w-[340px]"
          >
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />

              <Pie
                data={data.chart}
                dataKey="count"
                nameKey="status"
                innerRadius={70}
                outerRadius={110}
              />
            </PieChart>
          </ChartContainer>
        </div>

        <TaskStatusSummaryCards data={data} />

        {/* <TaskStatusLegend items={data.chart} /> */}
      </CardContent>
    </Card>
  );
}
