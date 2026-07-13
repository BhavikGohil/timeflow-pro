import { TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import type { TaskStatusResponse } from "@/features/projects/dashboard/types/task-status.type";

export async function getTaskStatusBreakdown(): Promise<TaskStatusResponse> {
  const now = new Date();

  const [
    totalTasks,
    todo,
    inProgress,
    inReview,
    blocked,
    completed,
    cancelled,
    overdue,
  ] = await Promise.all([
    prisma.task.count({
      where: {
        deletedAt: null,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.TODO,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.IN_PROGRESS,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.IN_REVIEW,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.BLOCKED,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.COMPLETED,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.CANCELLED,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        dueDate: {
          lt: now,
        },
        status: {
          notIn: [TaskStatus.COMPLETED, TaskStatus.CANCELLED],
        },
      },
    }),
  ]);

  return {
    summary: {
      totalTasks,

      todo,

      inProgress,

      inReview,

      blocked,

      completed,

      cancelled,

      overdue,

      chart: [
        {
          status: "Todo",
          count: todo,
        },
        {
          status: "In Progress",
          count: inProgress,
        },
        {
          status: "In Review",
          count: inReview,
        },
        {
          status: "Blocked",
          count: blocked,
        },
        {
          status: "Completed",
          count: completed,
        },
        {
          status: "Cancelled",
          count: cancelled,
        },
      ],
    },
  };
}
