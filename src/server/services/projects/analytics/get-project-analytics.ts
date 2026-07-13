export async function getProjectAnalytics() {
  const today = new Date();

  const completionTrend = Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today);

    date.setDate(today.getDate() - (29 - index));

    return {
      date: date.toISOString().split("T")[0],
      createdTasks: Math.floor(Math.random() * 8) + 2,
      completedTasks: Math.floor(Math.random() * 8) + 1,
    };
  });

  return {
    completionTrend,
  };
}
