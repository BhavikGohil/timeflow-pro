import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { ProjectDocument } from "../types/project-document.type";

interface Props {
  projectId: string;
  file: File;
}

export async function uploadProjectDocument({
  projectId,
  file,
}: Props): Promise<ProjectDocument> {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post<ApiResponse<ProjectDocument>>(
    `/projects/${projectId}/documents`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
