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

interface Props {
  defaultValues?: UserFormValues;
  onSuccess?: () => void;
}

export default function UserForm({
  defaultValues,
  onSuccess,
}: Props) {
  const mutation = useCreateUser();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues:
      defaultValues ?? {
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

  const submit = async (
    values: UserFormValues,
  ) => {
    await mutation.mutateAsync(values);
    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4"
    >
      <div>
        <label className="text-sm font-medium">
          Employee Code
        </label>

        <Input
          {...register("employeeCode")}
        />

        {errors.employeeCode && (
          <p className="text-sm text-red-500">
            {errors.employeeCode.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          First Name
        </label>

        <Input
          {...register("firstName")}
        />

        {errors.firstName && (
          <p className="text-sm text-red-500">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Last Name
        </label>

        <Input
          {...register("lastName")}
        />

        {errors.lastName && (
          <p className="text-sm text-red-500">
            {errors.lastName.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Email
        </label>

        <Input
          type="email"
          {...register("email")}
        />

        {errors.email && (
          <p className="text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Designation
        </label>

        <Input
          {...register("designation")}
        />

        {errors.designation && (
          <p className="text-sm text-red-500">
            {errors.designation.message}
          </p>
        )}
      </div>

      <DepartmentSelect
        control={control}
      />

      <RoleSelect
        control={control}
      />

      <StatusSelect
        control={control}
      />

      <Button
        type="submit"
        disabled={mutation.isPending}
      >
        {mutation.isPending
          ? "Saving..."
          : "Save User"}
      </Button>
    </form>
  );
}