"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useCreateTaskChecklist } from "../hooks/use-create-task-checklist";

interface Props {
  taskId: string;
}

export default function TaskChecklistForm({ taskId }: Props) {
  const [title, setTitle] = useState("");

  const mutation = useCreateTaskChecklist();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) return;

    await mutation.mutateAsync({
      taskId,
      title,
    });

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <Input
        placeholder="Add checklist item..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Adding..." : "Add"}
      </Button>
    </form>
  );
}
