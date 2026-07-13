"use client";

import { Line, LineChart, CartesianGrid, XAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useProjectAnalytics } from "../hooks/use-project-analytics";
import { formatChartDate } from "../../activity/lib/format-chart-date";

const chartConfig = {
  createdTasks: {
    label: "Created",
    color: "hsl(var(--chart-1))",
  },
  completedTasks: {
    label: "Completed",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function CompletionTrendChart() {
  const { data, isPending } = useProjectAnalytics();

  if (isPending) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Completion Trends</CardTitle>
        </CardHeader>

        <CardContent>Loading...</CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Completion Trends</CardTitle>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <LineChart data={data?.completionTrend}>
            <CartesianGrid vertical={false} />

            <XAxis dataKey="date" tickFormatter={formatChartDate} />

            <ChartTooltip content={<ChartTooltipContent />} />

            <Line
              dataKey="createdTasks"
              stroke="var(--color-createdTasks)"
              strokeWidth={2}
              dot={false}
            />

            <Line
              dataKey="completedTasks"
              stroke="var(--color-completedTasks)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
