import { formatDateKey } from "./format-date-key";

export function createDateSeries(startDate: Date, endDate: Date): string[] {
  const dates: string[] = [];

  const current = new Date(startDate);

  while (current <= endDate) {
    dates.push(formatDateKey(current));

    current.setDate(current.getDate() + 1);
  }

  return dates;
}
