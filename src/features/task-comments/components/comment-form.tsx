"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { commentSchema, type CommentFormData } from "../schemas/comment-schema";

import { useCreateComment } from "../hooks/use-create-comment";

interface Props {
  taskId: string;
}

export default function CommentForm({ taskId }: Props) {
  const mutation = useCreateComment();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),

    defaultValues: {
      comment: "",
    },
  });

  async function submit(values: CommentFormData) {
    await mutation.mutateAsync({
      taskId,
      data: values,
    });

    reset();
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-3">
      <Textarea
        rows={4}
        placeholder="Write a comment..."
        {...register("comment")}
      />

      {errors.comment && (
        <p className="text-sm text-red-500">{errors.comment.message}</p>
      )}

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Posting..." : "Post Comment"}
      </Button>
    </form>
  );
}
