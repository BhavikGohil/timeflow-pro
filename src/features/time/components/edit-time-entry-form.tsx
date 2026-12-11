"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

import {
  UpdateTimeEntrySchema,
  updateTimeEntrySchema,
} from "../schemas/update-time-entry-schema";

import { useUpdateTimeEntry } from "../hooks/use-update-time-entry";
import { TimeEntry } from "../types/time-entry";

interface Props {
  id: string;
  entry: TimeEntry;
  defaultValues: UpdateTimeEntrySchema;
  onSuccess?: () => void;
}

export function EditTimeEntryForm({ id, defaultValues, onSuccess }: Props) {
  const mutation = useUpdateTimeEntry();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateTimeEntrySchema>({
    resolver: zodResolver(updateTimeEntrySchema),
    defaultValues,
  });

  async function submit(values: UpdateTimeEntrySchema) {
    await mutation.mutateAsync({
      id,
      ...values,
    });

    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      <div>
        <label className="text-sm font-medium">Description</label>

        <Input {...register("description")} />

        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Controller
          control={control}
          name="billable"
          render={({ field }) => (
            <Checkbox
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(Boolean(checked))}
            />
          )}
        />

        <label className="text-sm">Billable</label>
      </div>

      <div>
        <label className="text-sm font-medium">Hourly Rate</label>

        <Input
          type="number"
          {...register("hourlyRate", {
            valueAsNumber: true,
          })}
        />

        {errors.hourlyRate && (
          <p className="text-sm text-destructive">
            {errors.hourlyRate.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}
