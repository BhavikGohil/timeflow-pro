import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

import { changeUserStatus } from "../services/change-user-status";

import { userKeys } from "../services/query-keys";

export function useChangeUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
    }) =>
      changeUserStatus(id, {
        status,
      }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: userKeys.detail(variables.id),
      });

      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });

      toast.success("User status updated.");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
