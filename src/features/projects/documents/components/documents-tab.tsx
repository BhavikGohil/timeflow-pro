"use client";

import { useProjectDocuments } from "../hooks/use-project-documents";
import DocumentTable from "./document-table";

import { UploadButton } from "./upload-button";

interface Props {
  projectId: string;
}

export default function DocumentsTab({ projectId }: Props) {
  const {
    data: documents = [],
    uploadDocument,
    deleteDocument,
    isUploading,
  } = useProjectDocuments(projectId);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <UploadButton
          disabled={isUploading}
          onSelect={(file) =>
            uploadDocument({
              projectId,
              file,
            })
          }
        />
      </div>

      <DocumentTable
        documents={documents}
        onDelete={(document) =>
          deleteDocument({
            projectId,
            documentId: document.id,
          })
        }
      />
    </div>
  );
}
