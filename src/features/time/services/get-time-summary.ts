import { api } from "@/lib/api";

interface Props {
  userId: string;
}

export async function getTimeSummary({ userId }: Props) {
  const { data } = await api.get("/time/summary", {
    params: {
      userId,
    },
  });

  return data.data;
}
