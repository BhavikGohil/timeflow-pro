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

export default function StatusSelect({
  control,
}: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Status
      </label>

      <Controller
        control={control}
        name="status"
        render={({ field }) => (
          <Select
            value={field.value}
            onValueChange={field.onChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="ACTIVE">
                Active
              </SelectItem>

              <SelectItem value="INACTIVE">
                Inactive
              </SelectItem>

              <SelectItem value="SUSPENDED">
                Suspended
              </SelectItem>
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}