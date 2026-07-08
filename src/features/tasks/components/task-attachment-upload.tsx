"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUploadTaskAttachment } from "../hooks/use-upload-task-attachment";

interface Props {
  taskId: string;
}

export default function TaskAttachmentUpload({ taskId }: Props) {
  const [file, setFile] = useState<File>();

  const mutation = useUploadTaskAttachment();

  async function handleUpload() {
    if (!file) return;

    await mutation.mutateAsync({
      taskId,
      file,
    });

    setFile(undefined);
  }
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (selectedFile.size > MAX_FILE_SIZE) {
      alert("Maximum file size is 10 MB.");
      return;
    }

    setFile(selectedFile);
  }
  return (
    <div className="space-y-4">
      <input type="file" onChange={handleFileChange} />

      <Button
        type="button"
        onClick={handleUpload}
        disabled={!file || mutation.isPending}
      >
        <Upload className="mr-2 h-4 w-4" />

        {mutation.isPending ? "Uploading..." : "Upload File"}
      </Button>
    </div>
  );
}
