import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import { resetPassword } from "../services/reset-password";

import { userKeys } from "../services/query-keys";

export function useResetPassword() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        password: string;
        forcePasswordChange: boolean;
      };
    }) =>
      resetPassword(
        id,
        data,
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey:
          userKeys.detail(
            variables.id,
          ),
      });

      toast.success(
        "Password reset successfully.",
      );
    },

    onError: (
      error: Error,
    ) => {
      toast.error(
        error.message,
      );
    },
  });
}