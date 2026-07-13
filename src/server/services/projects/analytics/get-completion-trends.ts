import { buildCompletionTrends } from "./build-completion-trends";
import { getLast30DaysRange } from "./date-range";
import { getCompletedTasks } from "./get-completed-tasks";
import { getCreatedTasks } from "./get-created-tasks";

export async function getCompletionTrends() {
  const { startDate, endDate } = getLast30DaysRange();

  const createdTasks = await getCreatedTasks();

  const completedTasks = await getCompletedTasks();

  return buildCompletionTrends({
    startDate,
    endDate,
    created: createdTasks.map((task) => task.createdAt),
    completed: completedTasks.map((task) => task.updatedAt),
  });

  const today = new Date();

  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today);

    date.setDate(today.getDate() - (29 - index));

    return {
      date: date.toISOString().split("T")[0],
      createdTasks: Math.floor(Math.random() * 8) + 2,
      completedTasks: Math.floor(Math.random() * 8) + 1,
    };
  });
}
