"use client";

import { Paperclip, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useDeleteTaskAttachment } from "../hooks/use-delete-task-attachment";
import { useTaskAttachments } from "../hooks/use-task-attachments";

import TaskAttachmentUpload from "./task-attachment-upload";

interface Props {
  taskId: string;
}

export default function TaskAttachments({ taskId }: Props) {
  const { data: attachments = [], isLoading } =
    useTaskAttachments(taskId);

  const deleteMutation = useDeleteTaskAttachment();

  if (isLoading) {
    return (
      <div className="rounded-lg border p-6">
        Loading attachments...
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-lg border p-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Paperclip className="h-5 w-5" />
          Attachments ({attachments.length})
        </h2>
      </div>

      <TaskAttachmentUpload taskId={taskId} />

      {attachments.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No attachments uploaded.
        </p>
      ) : (
        <div className="space-y-3">
          {attachments.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between rounded-md border p-3"
            >
              <div>
                <p className="font-medium">{file.fileName}</p>

                <p className="text-xs text-muted-foreground">
                  {file.fileSize
                    ? `${(file.fileSize / 1024).toFixed(1)} KB`
                    : "-"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={file.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  Download
                </a>

                <Button
                  size="icon"
                  variant="ghost"
                  disabled={deleteMutation.isPending}
                  onClick={() =>
                    deleteMutation.mutate({
                      attachmentId: file.id,
                      taskId,
                    })
                  }
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}