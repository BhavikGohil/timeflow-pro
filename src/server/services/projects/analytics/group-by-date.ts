import { formatDateKey } from "./format-date-key";

export function groupByDate(dates: Date[]): Map<string, number> {
  const map = new Map<string, number>();

  for (const date of dates) {
    const key = formatDateKey(date);

    map.set(key, (map.get(key) ?? 0) + 1);
  }

  return map;
}
