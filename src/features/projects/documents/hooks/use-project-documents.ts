import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { deleteProjectDocument } from "../services/delete-project-document";
import { getProjectDocuments } from "../services/get-project-documents";
import { projectDocumentQueryKeys } from "../services/query-keys";
import { uploadProjectDocument } from "../services/upload-project-document";

interface UploadProps {
  projectId: string;
  file: File;
}

interface DeleteProps {
  projectId: string;
  documentId: string;
}

export function useProjectDocuments(projectId: string) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: projectDocumentQueryKeys.list(projectId),
    queryFn: () => getProjectDocuments(projectId),
    enabled: !!projectId,
  });

  const uploadMutation = useMutation({
    mutationFn: (data: UploadProps) => uploadProjectDocument(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectDocumentQueryKeys.list(projectId),
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (data: DeleteProps) => deleteProjectDocument(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectDocumentQueryKeys.list(projectId),
      });
    },
  });

  return {
    ...query,

    uploadDocument: uploadMutation.mutateAsync,
    deleteDocument: deleteMutation.mutateAsync,

    isUploading: uploadMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
