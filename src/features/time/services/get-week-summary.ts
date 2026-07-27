import { api } from "@/lib/api";

interface Props {
  userId: string;
}

export async function getWeekSummary({ userId }: Props) {
  const { data } = await api.get("/time/summary/week", {
    params: {
      userId,
    },
  });

  return data.data;
}
