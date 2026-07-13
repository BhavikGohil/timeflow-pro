export const memberKeys = {
  all: ["project-members"] as const,

  lists: () => [...memberKeys.all, "list"] as const,

  list: (projectId: string) => [...memberKeys.lists(), projectId] as const,
};
