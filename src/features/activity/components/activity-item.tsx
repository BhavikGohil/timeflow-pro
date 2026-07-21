"use client";

import {
  CalendarClock,
  CheckCircle2,
  Clock3,
  Edit3,
  FileText,
  Flag,
  ListChecks,
  MessageCircle,
  Paperclip,
  PlusCircle,
  UserCog,
  UserMinus,
  UserPlus,
} from "lucide-react";

import { ActivityAvatar } from "./activity-avatar";
import { ActivityDate } from "./activity-date";

import type { TaskActivity, TaskActivityType } from "../types/activity";

interface Props {
  activity: TaskActivity;
}

const ICONS: Partial<
  Record<TaskActivityType, React.ComponentType<{ className?: string }>>
> = {
  CREATED: PlusCircle,
  STATUS_CHANGED: CheckCircle2,
  PRIORITY_CHANGED: Flag,
  TITLE_CHANGED: Edit3,
  DESCRIPTION_CHANGED: FileText,
  DUE_DATE_CHANGED: CalendarClock,
  ASSIGNEE_CHANGED: UserCog,
  ASSIGNEE_ADDED: UserPlus,
  ASSIGNEE_REMOVED: UserMinus,
  COMMENT_ADDED: MessageCircle,
  ATTACHMENT_ADDED: Paperclip,
  CHECKLIST_UPDATED: ListChecks,
};

function getActivityMessage(activity: TaskActivity): string {
  switch (activity.type) {
    case "CREATED":
      return "Created this task";

    case "STATUS_CHANGED":
      return `Changed status from "${activity.oldValue ?? "-"}" to "${activity.newValue ?? "-"}"`;

    case "PRIORITY_CHANGED":
      return `Changed priority from "${activity.oldValue ?? "-"}" to "${activity.newValue ?? "-"}"`;

    case "TITLE_CHANGED":
      return "Updated the task title";

    case "DESCRIPTION_CHANGED":
      return "Updated the task description";

    case "DUE_DATE_CHANGED":
      return `Changed due date from "${activity.oldValue ?? "-"}" to "${activity.newValue ?? "-"}"`;

    case "ASSIGNEE_ADDED":
      return "Assigned a user";

    case "ASSIGNEE_REMOVED":
      return "Removed the assignee";

    case "ASSIGNEE_CHANGED":
      return "Changed assignee";

    case "COMMENT_ADDED":
      return "Added a comment";

    case "ATTACHMENT_ADDED":
      return "Added an attachment";

    case "CHECKLIST_UPDATED":
      return "Updated the checklist";

    case "TASK_MOVED":
      return "Moved the task";

    case "MILESTONE_CREATED":
      return "Created a milestone";

    case "MILESTONE_COMPLETED":
      return "Completed the milestone";

    default:
      return activity.type.replace(/_/g, " ");
  }
}

export function ActivityItem({ activity }: Props) {
  const Icon = ICONS[activity.type] ?? Clock3;

  return (
    <div className="relative flex gap-4 pb-8">
      <div className="absolute -left-[14px] top-5 rounded-full border bg-background p-1">
        <Icon className="h-3.5 w-3.5 text-primary" />
      </div>

      <ActivityAvatar user={activity.user} />

      <div className="flex-1 rounded-lg border bg-card p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-medium">
              {activity.user.firstName} {activity.user.lastName}
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              {getActivityMessage(activity)}
            </p>
          </div>

          <ActivityDate date={activity.createdAt} />
        </div>
      </div>
    </div>
  );
}
