"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { AnalyticsCard } from "./analytics-card";

import { useProjectAnalytics } from "../hooks/use-project-analytics";
import { TaskVelocitySummary } from "./task-velocity-summary";

const config = {
  completedTasks: {
    label: "Completed Tasks",
    color: "hsl(var(--chart-3))",
  },
};

export function TaskVelocityChart() {
  const { data } = useProjectAnalytics();

  if (!data?.velocity?.length) {
    return null;
  }

  return (
    <AnalyticsCard title="Task Velocity">
      <TaskVelocitySummary />

      <ChartContainer config={config} className="mt-6 h-[300px]">
        <BarChart data={data.velocity}>
          <CartesianGrid vertical={false} />

          <XAxis dataKey="week" />

          <ChartTooltip content={<ChartTooltipContent />} />

          <Bar dataKey="completedTasks" radius={6} />
        </BarChart>
      </ChartContainer>
    </AnalyticsCard>
  );
}
