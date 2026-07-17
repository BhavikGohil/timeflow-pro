"use client";

import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

import {
  taskSchema,
  type TaskFormData,
} from "@/features/tasks/schemas/task-schema";

import { useUpdateTask } from "@/features/tasks/hooks/use-update-task";

import type { EditTaskSheetProps } from "../types/task-sheet-types";

import { TaskTitleEditor } from "./task-title-editor";
import { TaskDescriptionEditor } from "./task-description-editor";
import { TaskPrioritySelect } from "./task-priority-select";
import { TaskAssigneeSelect } from "./task-assignee-select";
import { TaskDueDatePicker } from "./task-due-date-picker";
import { TaskProgressEditor } from "./task-progress-editor";
import { TaskHoursEditor } from "./task-hours-editor";

import { TaskDetailHeader } from "./task-detail-header";
import { TaskDetailTabs } from "./task-detail-tabs";

export function EditTaskSheet({
  projectId,
  task,
  open,
  onOpenChange,
}: EditTaskSheetProps) {
  const updateTask = useUpdateTask({
    projectId,
  });

  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),

    defaultValues: {
      name: task.name,
      description: task.description ?? "",
      status: task.status,
      priority: task.priority,
      progress: task.progress,
      dueDate: task.dueDate,
      assignedToId: task.assignee?.id ?? null,
      estimatedHours: task.estimatedHours,
      actualHours: task.actualHours,
      startDate: null,
    },
  });

  const { control, reset, setValue, handleSubmit, formState } = form;

  useEffect(() => {
    reset({
      name: task.name,
      description: task.description ?? "",
      status: task.status,
      priority: task.priority,
      progress: task.progress,
      dueDate: task.dueDate,
      assignedToId: task.assignee?.id ?? null,
      estimatedHours: task.estimatedHours,
      actualHours: task.actualHours,
      startDate: null,
    });
  }, [task, reset]);

  async function onSubmit(values: TaskFormData) {
    await updateTask.mutateAsync({
      taskId: task.id,
      data: values,
    });

    onOpenChange(false);
  }

  const estimatedHours = useWatch({
    control,
    name: "estimatedHours",
  });

  const actualHours = useWatch({
    control,
    name: "actualHours",
  });

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (updateTask.isPending) return;

        onOpenChange(nextOpen);
      }}
    >
      <SheetContent className="overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Edit Task</SheetTitle>

          <SheetDescription>Update task details.</SheetDescription>
        </SheetHeader>

        <TaskDetailHeader task={task} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-6">
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <TaskTitleEditor
                value={field.value}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TaskDescriptionEditor
                value={field.value ?? ""}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="priority"
            render={({ field }) => (
              <TaskPrioritySelect
                value={field.value}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="assignedToId"
            render={({ field }) => (
              <TaskAssigneeSelect
                projectId={projectId}
                value={field.value ?? null}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="dueDate"
            render={({ field }) => (
              <TaskDueDatePicker
                value={field.value ?? null}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="progress"
            render={({ field }) => (
              <TaskProgressEditor
                value={field.value}
                disabled={updateTask.isPending}
                onChange={field.onChange}
              />
            )}
          />

          <TaskHoursEditor
            estimatedHours={estimatedHours ?? null}
            actualHours={actualHours ?? null}
            disabled={updateTask.isPending}
            onEstimatedHoursChange={(value) =>
              setValue("estimatedHours", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
            onActualHoursChange={(value) =>
              setValue("actualHours", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />

          <div className="flex justify-end gap-3 border-t pt-6">
            <Button
              type="button"
              variant="outline"
              disabled={updateTask.isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={!formState.isDirty || updateTask.isPending}
            >
              {updateTask.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>

        <div className="border-t pt-6">
          <TaskDetailTabs projectId={projectId} task={task} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
