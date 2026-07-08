"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateTask } from "../hooks/use-create-task";
import { useUpdateTask } from "../hooks/use-update-task";
import { CreateTaskInput, createTaskSchema } from "../schemas/task-schema";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;

  taskId?: string;

  users: UserOption[];

  defaultValues?: CreateTaskInput;

  onSuccess?: () => void;
}

export default function TaskForm({
  projectId,
  taskId,
  users,
  defaultValues,
  onSuccess,
}: Props) {
  const createMutation = useCreateTask();

  const updateMutation = useUpdateTask({
    projectId,
  });

  const isEdit = Boolean(taskId);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),

    defaultValues: defaultValues ?? {
      name: "",
      description: "",
      assignedToId: "",
      priority: "MEDIUM",
      status: "TODO",
      estimatedHours: undefined,
      actualHours: undefined,
      progress: 0,
    },
  });

  async function submit(values: CreateTaskInput) {
    if (isEdit && taskId) {
      await updateMutation.mutateAsync({
        taskId,
        data: values,
      });
    } else {
      await createMutation.mutateAsync({
        projectId,
        data: values,
      });
    }

    onSuccess?.();
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      <div>
        <label className="text-sm font-medium">Task Name</label>

        <Input {...register("name")} placeholder="Task name" />

        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Description</label>

        <Textarea rows={4} {...register("description")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Status</label>

          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="TODO">Todo</SelectItem>

                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>

                  <SelectItem value="IN_REVIEW">In Review</SelectItem>

                  <SelectItem value="BLOCKED">Blocked</SelectItem>

                  <SelectItem value="COMPLETED">Completed</SelectItem>

                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Priority</label>

          <Controller
            control={control}
            name="priority"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="LOW">Low</SelectItem>

                  <SelectItem value="MEDIUM">Medium</SelectItem>

                  <SelectItem value="HIGH">High</SelectItem>

                  <SelectItem value="CRITICAL">Critical</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Assigned User</label>

        <Controller
          control={control}
          name="assignedToId"
          render={({ field }) => (
            <Select value={field.value ?? ""} onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select user" />
              </SelectTrigger>

              <SelectContent>
                {users.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.firstName} {user.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium">Estimated Hours</label>

          <Input
            type="number"
            {...register("estimatedHours", {
              valueAsNumber: true,
            })}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Actual Hours</label>

          <Input
            type="number"
            {...register("actualHours", {
              valueAsNumber: true,
            })}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Progress %</label>

          <Input
            type="number"
            min={0}
            max={100}
            {...register("progress", {
              valueAsNumber: true,
            })}
          />
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : isEdit ? "Update Task" : "Create Task"}
      </Button>
    </form>
  );
}
