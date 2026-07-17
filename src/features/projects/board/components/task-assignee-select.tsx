"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useMembers } from "@/features/projects/members/hooks/use-members";

import type { TaskAssigneeSelectProps } from "../types/task-sheet-types";

export function TaskAssigneeSelect({
  projectId,
  value,
  onChange,
  disabled,
}: TaskAssigneeSelectProps) {
  const { data, isLoading } = useMembers(projectId);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Assignee</label>

      <Select
        value={value ?? "unassigned"}
        disabled={disabled || isLoading}
        onValueChange={(value) =>
          onChange(value === "unassigned" ? null : value)
        }
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select assignee" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="unassigned">Unassigned</SelectItem>

          {data?.items.map((member) => (
            <SelectItem key={member.user.id} value={member.user.id}>
              {member.user.firstName} {member.user.lastName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
