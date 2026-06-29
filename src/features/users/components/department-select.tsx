"use client";

import { Controller, Control } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { UserFormValues } from "../schemas/user.schema";
import { useDepartments } from "../hooks/use-departments";

export default function DepartmentSelect({
  control,
}: {
  control: Control<UserFormValues>;
}) {
  const { data: departmentList = [], isLoading } = useDepartments();

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Department
      </label>

      <Controller
        control={control}
        name="departmentId"
        render={({ field }) => (
          <Select
            value={field.value ?? ""}
            onValueChange={field.onChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue
                placeholder={
                  isLoading
                    ? "Loading departments..."
                    : "Select department"
                }
              />
            </SelectTrigger>

            <SelectContent>
              {departmentList.map((department) => (
                <SelectItem
                  key={department.id}
                  value={department.id}
                >
                  {department.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}