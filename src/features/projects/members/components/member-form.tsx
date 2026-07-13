"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useUsers } from "@/features/users/hooks/use-users";
import type { User } from "@/features/users/types/user.type";

import { memberSchema } from "../schemas/member-schema";
import type { MemberFormData } from "../types/member.type";

interface Props {
  defaultValues?: MemberFormData;

  disableUser?: boolean;

  onSubmit: (values: MemberFormData) => Promise<void>;
}

export default function MemberForm({
  defaultValues,
  disableUser = false,
  onSubmit,
}: Props) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MemberFormData>({
    resolver: zodResolver(memberSchema),
    defaultValues: defaultValues ?? {
      userId: "",
      allocationPercentage: 100,
    },
  });

  const { data: users } = useUsers({
    page: 1,
    limit: 100,
  });
  console.log("users:", users);
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Team Member</label>

        <Controller
          control={control}
          name="userId"
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={disableUser}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select member" />
              </SelectTrigger>

              <SelectContent>
                {(users?.users ?? []).map((user: User) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.firstName} {user.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />

        {errors.userId && (
          <p className="text-sm text-red-500">{errors.userId.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Allocation Percentage</label>

        <Input
          type="number"
          min={0}
          max={100}
          {...register("allocationPercentage", {
            valueAsNumber: true,
          })}
        />

        {errors.allocationPercentage && (
          <p className="text-sm text-red-500">
            {errors.allocationPercentage.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Member"}
      </Button>
    </form>
  );
}
