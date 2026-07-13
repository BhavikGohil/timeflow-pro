"use client";

import { Line, LineChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useProjectAnalytics } from "../hooks/use-project-analytics";
import { formatChartDate } from "../lib/format-chart-date";
import { completionTrendChartConfig } from "../constants/analytics-chart-config";
import { AnalyticsLoading } from "./analytics-loading";
import { AnalyticsError } from "./analytics-error";
import { AnalyticsEmpty } from "./analytics-empty";
import { AnalyticsCard } from "./analytics-card";

export function CompletionTrendChart() {
  const { data, isPending, error } = useProjectAnalytics();

  if (isPending) {
    return <AnalyticsLoading />;
  }

  if (error) {
    return <AnalyticsError />;
  }

  const completionTrend = data?.completionTrend ?? [];

  if (completionTrend.length === 0) {
    return <AnalyticsEmpty />;
  }
  return (
    // <Card>
    //   <CardHeader>
    //     <CardTitle>Completion Trends</CardTitle>
    //   </CardHeader>

    //   <CardContent>
    //     <ChartContainer
    //       config={completionTrendChartConfig}
    //       className="h-[350px] w-full"
    //     >

    //     </ChartContainer>
    //   </CardContent>
    // </Card>

    <AnalyticsCard title="Completion Trends">
      <ChartContainer
        config={completionTrendChartConfig}
        className="h-[350px] w-full"
      >
        {/* <LineChart data={data?.completionTrend}> */}
        <LineChart data={completionTrend}>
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
    </AnalyticsCard>
  );
}
