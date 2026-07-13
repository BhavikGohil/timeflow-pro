import {
  Activity,
  ClipboardCheck,
  FileText,
  FolderKanban,
  UserPlus,
  UserMinus,
} from "lucide-react";

interface Props {
  type: string;
}

export function ActivityIcon({ type }: Props) {
  switch (type) {
    case "PROJECT_CREATED":
    case "PROJECT_UPDATED":
      return <FolderKanban className="size-5 text-blue-500" />;

    case "TASK_CREATED":
    case "TASK_UPDATED":
    case "TASK_COMPLETED":
      return <ClipboardCheck className="size-5 text-green-500" />;

    case "DOCUMENT_UPLOADED":
    case "DOCUMENT_DELETED":
      return <FileText className="size-5 text-orange-500" />;

    case "MEMBER_ADDED":
      return <UserPlus className="size-5 text-emerald-500" />;

    case "MEMBER_REMOVED":
      return <UserMinus className="size-5 text-red-500" />;

    default:
      return <Activity className="size-5 text-muted-foreground" />;
  }
}
