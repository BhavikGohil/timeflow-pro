import { createDateSeries } from "./create-date-series";
import { groupByDate } from "./group-by-date";

interface BuildCompletionTrendOptions {
  startDate: Date;
  endDate: Date;
  created: Date[];
  completed: Date[];
}

export function buildCompletionTrends({
  startDate,
  endDate,
  created,
  completed,
}: BuildCompletionTrendOptions) {
  const createdMap = groupByDate(created);

  const completedMap = groupByDate(completed);

  return createDateSeries(startDate, endDate).map((date) => ({
    date,

    createdTasks: createdMap.get(date) ?? 0,

    completedTasks: completedMap.get(date) ?? 0,
  }));
}
