"use client";

import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useCurrentUser } from "@/features/users/hooks/use-current-user";

import { useActiveTimer } from "../hooks/use-active-timer";
import { useTimerProjects } from "../hooks/use-timer-projects";

import { startTimer } from "../services/start-timer";
import { stopTimer } from "../services/stop-timer";

import { ActiveTimer } from "./active-timer";
import { ProjectSelect } from "./project-select";
import { TimerActions } from "./timer-actions";
import { useTimerTasks } from "../hooks/use-timer-tasks";
import { TaskSelect } from "./task-select";

export function TimerCard() {
  const currentUser = useCurrentUser();

  const { data: timer, refetch } = useActiveTimer();

  const { data: projects = [] } = useTimerProjects();

  const [projectId, setProjectId] = useState("");

  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    if (!projectId || !currentUser?.id) {
      return;
    }

    try {
      setLoading(true);

      await startTimer({
        userId: currentUser.id,
        projectId,
      });

      await refetch();
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async () => {
    if (!timer?.id || !currentUser?.id) {
      return;
    }

    try {
      setLoading(true);

      await stopTimer({
        id: timer.id,
        userId: currentUser.id,
      });

      await refetch();
    } finally {
      setLoading(false);
    }
  };
  const [taskId, setTaskId] = useState("");

  const { data: tasks = [] } = useTimerTasks(projectId);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Timer</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {timer ? (
          <>
            <ActiveTimer />

            <TimerActions
              running
              loading={loading}
              onStart={handleStart}
              onStop={handleStop}
            />
          </>
        ) : (
          <>
            <ProjectSelect
              projects={projects}
              value={projectId}
              onChange={(value) => {
                setProjectId(value);
                setTaskId("");
              }}
            />

            <TaskSelect
              tasks={tasks}
              value={taskId}
              disabled={!projectId}
              onChange={setTaskId}
            />

            <TimerActions
              running={false}
              loading={loading}
              disabled={!projectId}
              onStart={handleStart}
              onStop={handleStop}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}
