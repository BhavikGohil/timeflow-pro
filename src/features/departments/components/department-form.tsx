"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  departmentSchema,
  type DepartmentFormValues,
} from "../schemas/department.schema";

import { useCreateDepartment } from "../hooks/useCreateDepartment";
import { useUpdateDepartment } from "../hooks/useUpdateDepartment";

interface Props {
  departmentId?: string;
  defaultValues?: DepartmentFormValues;
  onSuccess?: () => void;
}

export default function DepartmentForm({
  departmentId,
  defaultValues,
  onSuccess,
}: Props) {
  const createMutation = useCreateDepartment();

  const updateMutation = useUpdateDepartment();

  const isEditMode = !!departmentId;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentSchema),

    defaultValues: defaultValues ?? {
      name: "",
      code: "",
      description: "",
    },
  });

  async function submit(values: DepartmentFormValues) {
    if (isEditMode && departmentId) {
      await updateMutation.mutateAsync({
        id: departmentId,
        data: values,
      });
    } else {
      await createMutation.mutateAsync(values);
    }

    onSuccess?.();
  }

  const isSubmitting =
    createMutation.isPending ||
    updateMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4"
    >
      <div>
        <label className="text-sm font-medium">
          Department Name
        </label>

        <Input
          {...register("name")}
          placeholder="Engineering"
        />

        {errors.name && (
          <p className="text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Department Code
        </label>

        <Input
          {...register("code")}
          placeholder="ENG"
        />

        {errors.code && (
          <p className="text-sm text-red-500">
            {errors.code.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Description
        </label>

        <Input
          {...register("description")}
          placeholder="Optional"
        />

        {errors.description && (
          <p className="text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? "Saving..."
          : isEditMode
            ? "Update Department"
            : "Create Department"}
      </Button>
    </form>
  );
}