import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { uploadAvatar } from "../services/upload-avatar";
import { userKeys } from "../services/query-keys";


interface UploadAvatarVariables {
  userId: string;
  file: File;
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, file }: UploadAvatarVariables) =>
      uploadAvatar(userId, file),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: userKeys.detail(variables.userId),
      });

      queryClient.invalidateQueries({
        queryKey: userKeys.lists(),
      });

      toast.success("Avatar updated successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}