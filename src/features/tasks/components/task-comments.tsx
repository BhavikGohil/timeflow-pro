"use client";

import { useTaskComments } from "../hooks/use-task-comments";
import TaskCommentForm from "./task-comment-form";

interface Props {
  taskId: string;
}

export default function TaskComments({ taskId }: Props) {
  const { data: comments = [] } = useTaskComments(taskId);

  return (
    <div className="space-y-6 rounded-lg border p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Comments ({comments.length})</h2>
      </div>

      <TaskCommentForm taskId={taskId} />

      {comments.length === 0 ? (
        <p className="text-sm text-muted-foreground">No comments yet.</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="rounded-md border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {comment.user.firstName} {comment.user.lastName}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm">
                {comment.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
