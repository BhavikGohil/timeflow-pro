export function getLast30DaysRange() {
  const endDate = new Date();

  const startDate = new Date();

  startDate.setDate(endDate.getDate() - 29);

  startDate.setHours(0, 0, 0, 0);
  endDate.setHours(23, 59, 59, 999);

  return {
    startDate,
    endDate,
  };
}
