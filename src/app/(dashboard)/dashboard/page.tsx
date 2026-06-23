import {
  FolderKanban,
  Users,
  Clock3,
  ClipboardList,
} from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";

import { MetricCard } from "@/components/dashboard/metric-card";

export default function DashboardPage() {
  return (
    <PageContainer
      title="Dashboard"
      description="Company overview"
    >
      <div
        className="
        grid
        gap-4
        md:grid-cols-2
        xl:grid-cols-4
        "
      >
        <MetricCard
          title="Projects"
          value="128"
          icon={FolderKanban}
          trend="+12%"
        />

        <MetricCard
          title="Users"
          value="245"
          icon={Users}
          trend="+5%"
        />

        <MetricCard
          title="Tasks"
          value="532"
          icon={ClipboardList}
          trend="+9%"
        />

        <MetricCard
          title="Hours"
          value="1420"
          icon={Clock3}
          trend="+21%"
        />
      </div>
    </PageContainer>
  );
}