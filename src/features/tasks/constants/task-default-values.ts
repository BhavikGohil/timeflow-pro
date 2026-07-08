import type { TaskFormData } from "../schemas/task-schema";

export const taskDefaultValues: TaskFormData = {
  name: "",

  description: "",

  status: "TODO",

  priority: "MEDIUM",

  progress: 0,

  estimatedHours: null,

  actualHours: null,

  startDate: null,

  dueDate: null,

  assignedToId: null,
};
