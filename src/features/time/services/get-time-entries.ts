import { api } from "@/lib/api";
import { TimeEntry } from "../types/time-entry";

interface Props {
  page?: number;
  limit?: number;
}

interface GetTimeEntriesResponse {
  data: TimeEntry[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function getTimeEntries({
  page = 1,
  limit = 10,
}: Props): Promise<GetTimeEntriesResponse> {
  const { data } = await api.get<{ data: GetTimeEntriesResponse }>(
    "/time/entries",
    {
      params: {
        page,
        limit,
      },
    },
  );

  return data.data;
}