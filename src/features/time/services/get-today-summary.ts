import { api } from "@/lib/api";

interface Props {
  userId: string;
}

export async function getTodaySummary({ userId }: Props) {
  const { data } = await api.get("/time/summary/today", {
    params: {
      userId,
    },
  });

  return data.data;
}
