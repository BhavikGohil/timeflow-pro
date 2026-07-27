import { api } from "@/lib/api";

interface Props {
  id: string;
}

export async function unlockTimesheet({ id }: Props) {
  const { data } = await api.patch(`/time/${id}/unlock`);

  return data.data;
}
