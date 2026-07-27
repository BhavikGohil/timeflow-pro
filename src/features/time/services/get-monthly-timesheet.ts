import { api } from "@/lib/api";

interface Props {
  month: number;
  year: number;
}

export async function getMonthlyTimesheet({ month, year }: Props) {
  const { data } = await api.get("/time/monthly-timesheet", {
    params: {
      month,
      year,
    },
  });

  return data.data;
}
