"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCreateTaskComment } from "@/features/task-comments/hooks/use-create-task-comment";

interface Props {
  taskId: string;
}

export default function TaskCommentForm({ taskId }: Props) {
  const [comment, setComment] = useState("");

  const mutation = useCreateTaskComment();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comment.trim()) return;

    await mutation.mutateAsync({
      taskId,
      comment,
    });

    setComment("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        rows={4}
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Adding..." : "Add Comment"}
      </Button>
    </form>
  );
}