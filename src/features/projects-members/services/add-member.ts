import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { MemberFormData } from "../types/member.type";

export async function addMember(projectId: string, data: MemberFormData) {
  const response = await api.post<ApiResponse<null>>(
    `/projects/${projectId}/members`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
