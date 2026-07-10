import ProjectDetailsPage from "@/features/projects/components/project-details-page";


interface Props {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function Page({
  params,
}: Props) {
  const { projectId } = await params;

  return (
    <ProjectDetailsPage
      projectId={projectId}
    />
  );
}