export const projectDocumentQueryKeys = {
  all: ["project-documents"] as const,

  list: (projectId: string) =>
    [...projectDocumentQueryKeys.all, projectId] as const,
};
