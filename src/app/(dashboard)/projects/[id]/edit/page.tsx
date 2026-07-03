import ProjectDetailsPage from "@/features/projects/components/project-details-page";


interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({
  params,
}: Props) {
  const { id } = await params;

  return (
    <ProjectDetailsPage
      projectId={id}
    />
  );
}