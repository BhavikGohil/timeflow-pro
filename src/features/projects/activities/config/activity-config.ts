import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  FileText,
  MessageSquare,
  Paperclip,
  Pencil,
  PlusCircle,
  Trash2,
  UserMinus,
  UserPlus,
} from "lucide-react";

interface ActivityConfig {
  icon: LucideIcon;
  iconClassName: string;
  badge: string;
}

export const activityConfig: Record<string, ActivityConfig> = {
  PROJECT_CREATED: {
    icon: PlusCircle,
    iconClassName: "text-emerald-600",
    badge: "Project",
  },

  PROJECT_UPDATED: {
    icon: Pencil,
    iconClassName: "text-blue-600",
    badge: "Project",
  },

  TASK_CREATED: {
    icon: PlusCircle,
    iconClassName: "text-emerald-600",
    badge: "Task",
  },

  TASK_UPDATED: {
    icon: Pencil,
    iconClassName: "text-blue-600",
    badge: "Task",
  },

  TASK_COMPLETED: {
    icon: CheckCircle2,
    iconClassName: "text-green-600",
    badge: "Completed",
  },

  TASK_DELETED: {
    icon: Trash2,
    iconClassName: "text-red-600",
    badge: "Deleted",
  },

  MEMBER_ADDED: {
    icon: UserPlus,
    iconClassName: "text-emerald-600",
    badge: "Member",
  },

  MEMBER_REMOVED: {
    icon: UserMinus,
    iconClassName: "text-orange-600",
    badge: "Member",
  },

  COMMENT_ADDED: {
    icon: MessageSquare,
    iconClassName: "text-indigo-600",
    badge: "Comment",
  },

  ATTACHMENT_ADDED: {
    icon: Paperclip,
    iconClassName: "text-slate-600",
    badge: "Attachment",
  },

  DOCUMENT_UPLOADED: {
    icon: FileText,
    iconClassName: "text-violet-600",
    badge: "Document",
  },
};
