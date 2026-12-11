"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { ProjectSelect } from "./project-select";
import { TaskSelect } from "./task-select";

import { TimeDescription } from "./time-description";

import { useTimerProjects } from "../hooks/use-timer-projects";

import { useCreateTimeEntry } from "../hooks/use-create-time-entry";
import { useProjectTasks } from "@/features/tasks/hooks/use-project-tasks";
import { BillableSwitch } from "./billable-switch";

interface Props {
  onSuccess: () => void;
}

export function ManualEntryForm({ onSuccess }: Props) {
  const { mutateAsync, isPending } = useCreateTimeEntry();

  const { data: projects = [] } = useTimerProjects();

  const [projectId, setProjectId] = useState("");

  const { data: tasks = [] } = useProjectTasks(projectId);

  const [taskId, setTaskId] = useState("");

  const [description, setDescription] = useState("");

  const [billable, setBillable] = useState(true);

  const [startTime, setStartTime] = useState("");

  const [endTime, setEndTime] = useState("");

  const handleSubmit = async () => {
    if (!projectId || !startTime || !endTime) {
      return;
    }

    await mutateAsync({
      projectId,
      taskId: taskId || undefined,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      billable,
    });
    setProjectId("");
    setTaskId("");
    setDescription("");
    setBillable(true);
    setStartTime("");
    setEndTime("");
    onSuccess();
  };

  return (
    <div className="space-y-5">
      <ProjectSelect
        projects={projects}
        value={projectId}
        onChange={setProjectId}
      />

      <TaskSelect
        tasks={tasks}
        value={taskId}
        onChange={setTaskId}
        disabled={!projectId}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Start Time</label>

          <input
            type="datetime-local"
            className="w-full rounded-md border px-3 py-2"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">End Time</label>

          <input
            type="datetime-local"
            className="w-full rounded-md border px-3 py-2"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
      </div>

      <BillableSwitch checked={billable} onCheckedChange={setBillable} />

      <TimeDescription
        value={description}
        maxLength={500}
        onChange={setDescription}
      />

      <Button className="w-full" onClick={handleSubmit} disabled={isPending}>
        {isPending ? "Saving..." : "Save Time Entry"}
      </Button>
    </div>
  );
}
