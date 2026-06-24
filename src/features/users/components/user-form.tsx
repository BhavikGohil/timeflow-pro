"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { userSchema, UserFormValues } from "../schemas/user.schema";

import { useCreateUser } from "../hooks/use-create-user";

import RoleSelect from "./role-select";
import StatusSelect from "./status-select";
import DepartmentSelect from "./department-select";
import { useUpdateUser } from "../hooks/use-update-user";

interface Props {
  userId?: string;
  defaultValues?: UserFormValues;
  onSuccess?: () => void;
}
export default function UserForm({ userId, defaultValues, onSuccess }: Props) {
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const isEditMode = !!userId;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: defaultValues ?? {
      employeeCode: "",
      firstName: "",
      lastName: "",
      email: "",
      designation: "",
      departmentId: "",
      role: "EMPLOYEE",
      status: "ACTIVE",
    },
  });

  const submit = async (values: UserFormValues) => {
    if (isEditMode && userId) {
      await updateMutation.mutateAsync({
        id: userId,
        data: values,
      });
    } else {
      await createMutation.mutateAsync(values);
    }

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Employee Code</label>

        <Input {...register("employeeCode")} />

        {errors.employeeCode && (
          <p className="text-sm text-red-500">{errors.employeeCode.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">First Name</label>

        <Input {...register("firstName")} />

        {errors.firstName && (
          <p className="text-sm text-red-500">{errors.firstName.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Last Name</label>

        <Input {...register("lastName")} />

        {errors.lastName && (
          <p className="text-sm text-red-500">{errors.lastName.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Email</label>

        <Input type="email" {...register("email")} />

        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Designation</label>

        <Input {...register("designation")} />

        {errors.designation && (
          <p className="text-sm text-red-500">{errors.designation.message}</p>
        )}
      </div>

      <DepartmentSelect control={control} />

      <RoleSelect control={control} />

      <StatusSelect control={control} />

      <Button
        type="submit"
        disabled={createMutation.isPending || updateMutation.isPending}
      >
        {createMutation.isPending || updateMutation.isPending
          ? "Saving..."
          : isEditMode
            ? "Update User"
            : "Create User"}
      </Button>
    </form>
  );
}
