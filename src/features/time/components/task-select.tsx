"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface TimerTask {
  id: string;
  name: string;
}

interface Props {
  tasks: TimerTask[];
  value?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function TaskSelect({ tasks, value, disabled, onChange }: Props) {
  return (
    <Select value={value} disabled={disabled} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select Task" />
      </SelectTrigger>

      <SelectContent>
        {tasks.map((task) => (
          <SelectItem key={task.id} value={task.id}>
            {task.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
