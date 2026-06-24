import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserProfileHeader } from "@/features/users/components/user-profile-header";
import { UserProfileTab } from "@/features/users/components/user-profile-tab";
import { Button } from "@/components/ui/button";
import NextLink from "next/link";
import { prisma } from "@/lib/prisma";
import { getUserActivity } from "@/server/services/activity/get-user-activity";
import { UserActivityTab } from "@/features/users/components/user-activity-tab";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function UserPage({ params }: Props) {
  const { slug } = await params;

  //  const employeeCode = getEmployeeCodeFromSlug(slug);

  const employeeCode = slug.split("-").slice(0, 2).join("-").toUpperCase();

  const user = await prisma.user.findUnique({
    where: {
      employeeCode,
    },

    include: {
      department: true,
    },
  });

  if (!user) {
    notFound();
  }
  const activities = await getUserActivity(user.id);
  return (
    <div className="space-y-6">
      <Button asChild variant="outline">
        <NextLink href="/users">Back to Users</NextLink>
      </Button>
      <UserProfileHeader user={user} />

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>

          <TabsTrigger value="projects">Projects</TabsTrigger>

          <TabsTrigger value="tasks">Tasks</TabsTrigger>

          <TabsTrigger value="activity">Activity</TabsTrigger>

          <TabsTrigger value="audit">Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <UserProfileTab user={user} />
        </TabsContent>
        <TabsContent value="activity">
          <UserActivityTab activities={activities} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
