interface ProjectWithTasks {
  tasks: {
    status: string;
    dueDate: Date | null;
  }[];
}

export function calculateProjectHealth(project: ProjectWithTasks) {
  const completed = project.tasks.filter(
    (task) => task.status === "COMPLETED",
  ).length;

  const percentage =
    project.tasks.length === 0 ? 100 : (completed / project.tasks.length) * 100;

  if (percentage >= 90) {
    return {
      score: 100,
      label: "Excellent" as const,
    };
  }

  if (percentage >= 70) {
    return {
      score: 80,
      label: "Good" as const,
    };
  }

  if (percentage >= 40) {
    return {
      score: 60,
      label: "At Risk" as const,
    };
  }

  return {
    score: 30,
    label: "Critical" as const,
  };
}
