"use client";

import { Control, Controller } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { UserFormValues } from "../schemas/user.schema";

interface Props {
  control: Control<UserFormValues>;
}

export default function RoleSelect({ control }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Role</label>

      <Controller
        control={control}
        name="role"
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select role" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="ADMIN">Admin</SelectItem>

              <SelectItem value="FINANCE_MANAGER">Finance Manager</SelectItem>

              <SelectItem value="PROJECT_MANAGER">Project Manager</SelectItem>

              <SelectItem value="TEAM_LEAD">Team Lead</SelectItem>

              <SelectItem value="EMPLOYEE">Employee</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}
