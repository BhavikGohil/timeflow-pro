"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Switch } from "@/components/ui/switch";

import { Controller } from "react-hook-form";

import { useClients } from "@/features/clients/hooks/useClients";

import { useCreateProject } from "../hooks/use-create-project";
import { useUpdateProject } from "../hooks/use-update-project";
import { CreateProjectInput, createProjectSchema } from "../schemas/project.schema";


interface Props {
  projectId?: string;

  defaultValues?: CreateProjectInput;

  onSuccess?: () => void;
}

export default function ProjectForm({
  projectId,
  defaultValues,
  onSuccess,
}: Props) {
  const createMutation = useCreateProject();

  const updateMutation = useUpdateProject();

  const { data: clients } = useClients({
    page: 1,
    limit: 100,
  });

  const isEditMode = !!projectId;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),

    defaultValues: defaultValues ?? {
      projectCode: "",
      name: "",
      description: "",
      clientId: "",
      estimatedHours: undefined,
      budget: undefined,
      isBillable: true,
      status: "ACTIVE",
    },
  });

  async function submit(values: CreateProjectInput) {
    if (isEditMode && projectId) {
      await updateMutation.mutateAsync({
        id: projectId,
        data: values,
      });
    } else {
      await createMutation.mutateAsync(values);
    }

    onSuccess?.();
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      <div>
        <label className="text-sm font-medium">Project Code</label>

        <Input {...register("projectCode")} placeholder="PRJ-0001" />

        {errors.projectCode && (
          <p className="text-sm text-red-500">{errors.projectCode.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Project Name</label>

        <Input {...register("name")} />

        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Client</label>

        <Controller
          control={control}
          name="clientId"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select Client" />
              </SelectTrigger>

              <SelectContent>
                {clients?.items.map((client) => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Description</label>

        <Textarea rows={4} {...register("description")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Estimated Hours</label>

          <Input
            type="number"
            {...register("estimatedHours", {
              valueAsNumber: true,
            })}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Budget</label>

          <Input
            type="number"
            step="0.01"
            {...register("budget", {
              valueAsNumber: true,
            })}
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Status</label>

        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>

                <SelectItem value="ON_HOLD">On Hold</SelectItem>

                <SelectItem value="COMPLETED">Completed</SelectItem>

                <SelectItem value="ARCHIVED">Archived</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex items-center justify-between rounded-md border p-3">
        <label className="font-medium">Billable Project</label>

        <Controller
          control={control}
          name="isBillable"
          render={({ field }) => (
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          )}
        />
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? "Saving..."
          : isEditMode
            ? "Update Project"
            : "Create Project"}
      </Button>
    </form>
  );
}
