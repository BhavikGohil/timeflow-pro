import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

import { userKeys } from "../services/query-keys";
import { updateProfile } from "@/server/services/users/update-profile";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Parameters<typeof updateProfile>[1];
    }) => updateProfile(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: userKeys.detail(variables.id),
      });

      queryClient.invalidateQueries({
        queryKey: userKeys.all,
      });

      toast.success("Profile updated successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
