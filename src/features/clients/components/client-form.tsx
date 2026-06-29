"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useCreateClient } from "../hooks/useCreateClient";

import { ClientFormValues } from "../types/client";
import { clientSchema } from "../schemas/client-schema";
import { useUpdateClient } from "../hooks/useUpdateClient";

interface Props {
  clientId?: string;
  defaultValues?: ClientFormValues;
  onSuccess?: () => void;
}

export default function ClientForm({
  clientId,
  defaultValues,
  onSuccess,
}: Props) {
  const createMutation = useCreateClient();

  const updateMutation = useUpdateClient();

  const isEditMode = !!clientId;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),

    defaultValues: defaultValues ?? {
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
    },
  });

  async function submit(values: ClientFormValues) {
    if (isEditMode && clientId) {
      await updateMutation.mutateAsync({
        id: clientId,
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
          Client Name
        </label>

        <Input
          {...register("name")}
          placeholder="Acme Inc."
        />

        {errors.name && (
          <p className="text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Contact Person
        </label>

        <Input
          {...register("contactPerson")}
          placeholder="John Doe"
        />

        {errors.contactPerson && (
          <p className="text-sm text-red-500">
            {errors.contactPerson.message}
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
          placeholder="john@company.com"
        />

        {errors.email && (
          <p className="text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">
          Phone
        </label>

        <Input
          {...register("phone")}
          placeholder="+91 9876543210"
        />

        {errors.phone && (
          <p className="text-sm text-red-500">
            {errors.phone.message}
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
            ? "Update Client"
            : "Create Client"}
      </Button>
    </form>
  );
}