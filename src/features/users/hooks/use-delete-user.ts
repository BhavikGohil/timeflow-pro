"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import { deleteUser } from "../services/delete-user";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onSuccess: () => {
      toast.success(
        "User deleted successfully",
      );

      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}