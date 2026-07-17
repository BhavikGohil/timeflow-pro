import type { TaskPriority } from "@prisma/client";

import type { TaskFormData } from "@/features/tasks/schemas/task-schema";
import { BoardTask } from "../types/project-board";

export interface EditTaskSheetProps {
  projectId: string;
  task: BoardTask;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export type EditTaskForm = Pick<
  TaskFormData,
  | "name"
  | "description"
  | "priority"
  | "progress"
  | "dueDate"
  | "assignedToId"
  | "estimatedHours"
  | "actualHours"
>;

export interface EditorProps {
  disabled?: boolean;
  isSaving?: boolean;
}

export interface TaskTitleEditorProps extends EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export interface TaskDescriptionEditorProps extends EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export interface TaskPrioritySelectProps extends EditorProps {
  value: TaskPriority;
  onChange: (priority: TaskPriority) => void | Promise<void>;
}

export interface TaskAssigneeSelectProps extends EditorProps {
  projectId: string;
  value: string | null;
  onChange: (userId: string | null) => void | Promise<void>;
}

export interface TaskProgressEditorProps extends EditorProps {
  value: number;
  onChange: (progress: number) => void;
}

export interface TaskDueDatePickerProps extends EditorProps {
  value: string | null;
  onChange: (date: string | null) => void;
}

export interface TaskHoursEditorProps extends EditorProps {
  estimatedHours: number | null;
  actualHours: number | null;
  onEstimatedHoursChange: (hours: number | null) => void;
  onActualHoursChange: (hours: number | null) => void;
}
export interface TaskDescriptionEditorProps extends EditorProps {
  value: string;
  onChange: (value: string) => void;
}
