"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useProjectAnalytics } from "../hooks/use-project-analytics";

import { TeamPerformanceCard } from "./team-performance-card";
import { TeamPerformanceEmpty } from "./team-performance-empty";

const chartConfig = {
  completedTasks: {
    label: "Completed Tasks",
    color: "hsl(var(--chart-4))",
  },
};

export function TeamPerformanceChart() {
  const { data } = useProjectAnalytics();

  if (!data?.teamPerformance?.length) {
    return <TeamPerformanceEmpty />;
  }

  return (
    <TeamPerformanceCard title="Team Performance">
      <ChartContainer config={chartConfig} className="h-[300px]">
        <BarChart data={data.teamPerformance}>
          <CartesianGrid vertical={false} />

          <XAxis dataKey="name" />

          <ChartTooltip content={<ChartTooltipContent />} />

          <Bar dataKey="completedTasks" radius={6} />
        </BarChart>
      </ChartContainer>
    </TeamPerformanceCard>
  );
}
