import { FileText } from "lucide-react";

import { activityConfig } from "../config/activity-config";

interface Props {
  type: string;
  className?: string;
}

export function ProjectActivityIcon({ type, className }: Props) {
  const config = activityConfig[type];

  const Icon = config?.icon ?? FileText;

  return (
    <Icon className={`${config?.iconClassName ?? ""} ${className ?? ""}`} />
  );
}
