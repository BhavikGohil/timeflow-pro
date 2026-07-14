interface TrendPoint {
  date: string;
  createdTasks: number;
  completedTasks: number;
}

export function mergeCompletionTrends(
  created: Date[],
  completed: Date[],
): TrendPoint[] {
  const trendMap = new Map<string, TrendPoint>();

  function ensureDate(date: Date): TrendPoint {
    const key = date.toISOString().split("T")[0];

    let point = trendMap.get(key);

    if (!point) {
      point = {
        date: key,
        createdTasks: 0,
        completedTasks: 0,
      };

      trendMap.set(key, point);
    }

    return point;
  }

  for (const date of created) {
    ensureDate(date).createdTasks++;
  }

  for (const date of completed) {
    ensureDate(date).completedTasks++;
  }

  return [...trendMap.values()].sort((a, b) => a.date.localeCompare(b.date));
}
