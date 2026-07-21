import { useState } from "react";

import { format } from "date-fns";
import { Pencil, Trash2, X, Check } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { useTaskComments } from "../hooks/use-task-comments";
import { useUpdateComment } from "@/features/task-comments/hooks/use-update-comment";
import { useDeleteComment } from "@/features/task-comments/hooks/use-delete-comment";

// import { useDeleteComment } from "../hooks/use-delete-comment";
interface Props {
  taskId: string;
}

export default function CommentsList({ taskId }: Props) {
  const { data, isLoading } = useTaskComments(taskId);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

  const updateMutation = useUpdateComment();
  const deleteMutation = useDeleteComment();

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading comments...</p>;
  }

  if (!data?.length) {
    return <p className="text-sm text-muted-foreground">No comments yet.</p>;
  }

  return (
    <div className="space-y-4">
      {data.map((comment) => (
        <div key={comment.id} className="flex gap-3 rounded-lg border p-4">
          <Avatar>
            <AvatarImage src={comment.user.avatarUrl ?? ""} />

            <AvatarFallback>
              {comment.user.firstName.charAt(0)}
              {comment.user.lastName.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">
                {comment.user.firstName} {comment.user.lastName}
              </h4>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {format(new Date(comment.createdAt), "dd MMM yyyy hh:mm a")}
                </span>

                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setEditingId(comment.id);
                    setCommentText(comment.comment);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>

                <Button
                  size="icon"
                  variant="ghost"
                  disabled={deleteMutation.isPending}
                  onClick={() => {
                    if (!confirm("Delete this comment?")) return;

                    deleteMutation.mutate({
                      commentId: comment.id,
                      taskId,
                    });
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>

            {editingId === comment.id ? (
              <div className="mt-2 space-y-3">
                <Textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={4}
                />

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    disabled={updateMutation.isPending}
                    onClick={() =>
                      updateMutation.mutate(
                        {
                          commentId: comment.id,
                          data: {
                            comment: commentText,
                          },
                        },
                        {
                          onSuccess: () => {
                            setEditingId(null);
                            setCommentText("");
                          },
                        },
                      )
                    }
                  >
                    <Check className="mr-1 h-4 w-4" />
                    Save
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingId(null);
                      setCommentText("");
                    }}
                  >
                    <X className="mr-1 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-2 whitespace-pre-wrap text-sm">
                {comment.comment}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
