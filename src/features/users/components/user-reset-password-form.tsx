"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

import { useResetPassword } from "../hooks/use-reset-password";
import {
  resetPasswordSchema,
  ResetPasswordValues,
} from "../schemas/reset-password.schema";
import z from "zod";

interface Props {
  userId: string;
  onSuccess?: () => void;
}

export default function UserResetPasswordForm({ userId, onSuccess }: Props) {
  const mutation = useResetPassword();

  const form = useForm<z.input<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      forcePasswordChange: true,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = form;

  const forcePasswordChange = useWatch({
    control,
    name: "forcePasswordChange",
  });

  const submit = async (values: ResetPasswordValues) => {
    await mutation.mutateAsync({
      id: userId,
      data: values,
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium">New Password</label>

        <Input
          type="password"
          placeholder="Enter new password"
          {...register("password")}
        />

        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          checked={forcePasswordChange}
          onCheckedChange={(checked) =>
            setValue("forcePasswordChange", checked === true, {
              shouldValidate: true,
            })
          }
        />

        <label className="text-sm">Force password change on next login</label>
      </div>

      {errors.forcePasswordChange && (
        <p className="text-sm text-destructive">
          {errors.forcePasswordChange.message}
        </p>
      )}

      <Button type="submit" disabled={mutation.isPending} className="w-full">
        {mutation.isPending ? "Resetting..." : "Reset Password"}
      </Button>
    </form>
  );
}
