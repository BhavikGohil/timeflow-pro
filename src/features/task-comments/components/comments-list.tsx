"use client";

import { format } from "date-fns";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { useTaskComments } from "../hooks/use-task-comments";

interface Props {
  taskId: string;
}

export default function CommentsList({ taskId }: Props) {
  const { data, isLoading } = useTaskComments(taskId);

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

              <span className="text-xs text-muted-foreground">
                {format(new Date(comment.createdAt), "dd MMM yyyy hh:mm a")}
              </span>
            </div>

            <p className="mt-2 whitespace-pre-wrap text-sm">
              {comment.comment}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
