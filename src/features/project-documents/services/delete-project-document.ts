import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

interface Props {
  projectId: string;
  documentId: string;
}

export async function deleteProjectDocument({
  projectId,
  documentId,
}: Props): Promise<void> {
  const response = await api.delete<ApiResponse<null>>(
    `/projects/${projectId}/documents/${documentId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }
}
