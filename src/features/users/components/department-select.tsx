"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useDepartments } from "../hooks/use-departments";

interface DepartmentSelectProps<
  T extends FieldValues,
> {
  control: Control<T>;
  name?: Path<T>;
  label?: string;
}

export default function DepartmentSelect<
  T extends FieldValues,
>({
  control,
  name = "departmentId" as Path<T>,
  label = "Department",
}: DepartmentSelectProps<T>) {
  const {
    data: departmentList = [],
    isLoading,
  } = useDepartments();

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
      </label>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select
            value={(field.value as string) ?? ""}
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
              {departmentList.map(
                (department) => (
                  <SelectItem
                    key={department.id}
                    value={
                      department.id
                    }
                  >
                    {department.name}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}