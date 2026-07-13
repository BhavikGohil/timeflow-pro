export async function getWorkloadDistribution() {
  return [
    {
      name: "Development",
      tasks: 42,
    },
    {
      name: "Testing",
      tasks: 18,
    },
    {
      name: "Design",
      tasks: 11,
    },
    {
      name: "Review",
      tasks: 9,
    },
  ];
}
