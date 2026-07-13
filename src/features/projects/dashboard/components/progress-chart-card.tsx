"use client";

import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ProgressChartFilter } from "./progress-chart-filter";
import { ProgressChart } from "./progress-chart";

export function ProgressChartCard() {
  const [filter, setFilter] = useState<ProgressChartFilter>("12m");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Project Progress</CardTitle>

        <ProgressChartFilter value={filter} onChange={setFilter} />
      </CardHeader>

      <CardContent>
        <ProgressChart />
      </CardContent>
    </Card>
  );
}
