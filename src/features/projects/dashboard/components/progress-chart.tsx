"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useProjectProgressChart } from "../hooks/use-project-progress-chart";

export function ProgressChart() {
  const { data, isLoading } = useProjectProgressChart();

  if (isLoading) {
    return <div className="h-[350px] animate-pulse rounded-lg bg-muted" />;
  }

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data?.chart}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="month" />

        <YAxis allowDecimals={false} />

        <Tooltip />

        <Legend />

        <Bar dataKey="createdProjects" name="Created" radius={[4, 4, 0, 0]} />

        <Bar
          dataKey="completedProjects"
          name="Completed"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
