import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { MemberListResponse } from "../types/member.type";

export async function getMembers(
  projectId: string,
): Promise<MemberListResponse> {
  const response = await api.get<ApiResponse<MemberListResponse>>(
    `/projects/${projectId}/members`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
