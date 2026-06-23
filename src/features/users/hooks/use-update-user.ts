"use client";

import { toast } from "sonner";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { userKeys } from "../services/query-keys";
import { updateUser } from "../services/update-user";

interface Payload {
  id: string;

  data: Parameters<
    typeof updateUser
  >[1];
}

export function useUpdateUser() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: Payload) =>
      updateUser(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey:
          userKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey:
          userKeys.detail(
            variables.id,
          ),
      });

      toast.success(
        "User updated successfully",
      );
    },

    onError: () => {
      toast.error(
        "Failed to update user",
      );
    },
  });
}