import { api } from "@/lib/api";

interface Props {
  ids: string[];
}

export async function bulkApproveTimesheets({ ids }: Props) {
  const { data } = await api.patch("/time/bulk-approve", {
    ids,
  });

  return data.data;
}
