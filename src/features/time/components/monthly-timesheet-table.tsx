"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


import { useMonthlyTimesheet } from "../hooks/use-monthly-timesheet";
import { MonthlyTimesheetTable } from "./monthly-timesheet-data-table";

interface Props {
  month: number;
  year: number;
}

export function MonthlyTimesheet({ month, year }: Props) {
  const { data, isLoading } = useMonthlyTimesheet({
    month,
    year,
  });

  if (isLoading) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Timesheet</CardTitle>
      </CardHeader>

      <CardContent>
        <MonthlyTimesheetTable data={data ?? []} />
      </CardContent>
    </Card>
  );
}
