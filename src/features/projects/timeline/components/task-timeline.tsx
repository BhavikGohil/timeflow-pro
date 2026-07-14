"use client";

import { TaskTimelineList } from "./task-timeline-list";
import { TaskTimelineSummary } from "./task-timeline-summary";

import { buildTaskTimelineSummary } from "../lib/build-task-timeline-summary";
import { useTaskTimelineQuery } from "../hooks/use-task-timeline-query";

export function TaskTimeline() {
  const { data = [], isLoading } = useTaskTimelineQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const summary = buildTaskTimelineSummary(data);

  return (
    <div className="space-y-6">
      <TaskTimelineSummary summary={summary} />

      <TaskTimelineList tasks={data} />
    </div>
  );
}
