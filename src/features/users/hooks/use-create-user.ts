"use client";

import { toast } from "sonner";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";


import { userKeys } from "../services/query-keys";
import { createUser } from "../services/create-user";

export function useCreateUser() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          userKeys.all,
      });

      toast.success(
        "User created successfully",
      );
    },

    onError: () => {
      toast.error(
        "Failed to create user",
      );
    },
  });
}