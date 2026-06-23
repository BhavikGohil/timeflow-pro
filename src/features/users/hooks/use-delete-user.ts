"use client";

import { toast } from "sonner";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteUser } from "../services/delete-user";
import { userKeys } from "../services/query-keys";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: userKeys.all,
      });

      const previousUsers = queryClient.getQueriesData({
        queryKey: userKeys.all,
      });

      return {
        previousUsers,
      };
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });

      toast.success("User deleted successfully");
    },

    onError: () => {
      toast.error("Failed to delete user");
    },
  });
}
