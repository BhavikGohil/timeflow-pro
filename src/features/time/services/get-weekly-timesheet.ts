import { api } from "@/lib/api";

interface Props {
  userId: string;
  weekStart: string;
}

export async function getWeeklyTimesheet({ userId, weekStart }: Props) {
  const { data } = await api.get("/time/weekly-timesheet", {
    params: {
      userId,
      weekStart,
    },
  });

  return data.data;
}
