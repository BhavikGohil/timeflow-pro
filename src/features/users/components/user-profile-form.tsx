"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  updateProfileSchema,
  UpdateProfileValues,
} from "../schemas/update-profile.schema";

import { User } from "../types/user.type";

import { useUpdateProfile } from "../hooks/use-update-profile";

import DepartmentSelect from "./department-select";
import { UserAvatarUpload } from "./user-avatar-upload";

interface Props {
  user: User;
  onSuccess?: () =>void;
}

export default function UserProfileForm({
  user,
  onSuccess,
}: Props) {
  const updateMutation =
    useUpdateProfile();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } =
    useForm<UpdateProfileValues>({
      resolver: zodResolver(
        updateProfileSchema,
      ),

      defaultValues: {
        firstName:
          user.firstName,

        lastName:
          user.lastName,

        designation:
          user.designation ??
          "",

        departmentId:
          user.departmentId ??
          "",
      },
    });

  const submit = async (
    values: UpdateProfileValues,
  ) => {
    await updateMutation.mutateAsync({
      id: user.id,
      data: values,
    });

    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit(
        submit,
      )}
      className="space-y-6"
    >
      <div className="flex justify-center">
        <UserAvatarUpload
          userId={user.id}
          avatarUrl={
            user.avatarUrl
          }
        />
      </div>

      <div>
        <label className="text-sm font-medium">
          First Name
        </label>

        <Input
          {...register(
            "firstName",
          )}
        />

        {errors.firstName && (
          <p className="text-sm text-red-500">
            {
              errors.firstName
                .message
            }
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Last Name
        </label>

        <Input
          {...register(
            "lastName",
          )}
        />

        {errors.lastName && (
          <p className="text-sm text-red-500">
            {
              errors.lastName
                .message
            }
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Designation
        </label>

        <Input
          {...register(
            "designation",
          )}
        />

        {errors.designation && (
          <p className="text-sm text-red-500">
            {
              errors
                .designation
                ?.message
            }
          </p>
        )}
      </div>

      <DepartmentSelect
        control={control}
      />

      <Button
        type="submit"
        disabled={
          updateMutation.isPending
        }
      >
        {updateMutation.isPending
          ? "Saving..."
          : "Save Changes"}
      </Button>
    </form>
  );
}