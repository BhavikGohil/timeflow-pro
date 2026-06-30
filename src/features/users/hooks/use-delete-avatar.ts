import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { deleteAvatar } from "../services/delete-avatar";
import { userKeys } from "../services/query-keys";

export function useDeleteAvatar() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: deleteAvatar,

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: userKeys.detail(id),
      });

      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });

      toast.success(
        "Avatar removed successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}