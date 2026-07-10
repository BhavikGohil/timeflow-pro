import {
  Calendar,
  Flag,
  MessageCircle,
  Paperclip,
  Pencil,
  Plus,
  Trash2,
  UserPlus,
} from "lucide-react";

interface Props {
  type: string;
  className?: string;
}

export function TaskActivityIcon({ type, className }: Props) {
  switch (type) {
    case "CREATED":
      return <Plus className={className} />;

    case "TITLE_CHANGED":
    case "DESCRIPTION_CHANGED":
      return <Pencil className={className} />;

    case "STATUS_CHANGED":
      return <Pencil className={className} />;

    case "PRIORITY_CHANGED":
      return <Flag className={className} />;

    case "DUE_DATE_CHANGED":
      return <Calendar className={className} />;

    case "COMMENT_ADDED":
    case "COMMENT_UPDATED":
      return <MessageCircle className={className} />;

    case "COMMENT_DELETED":
      return <Trash2 className={className} />;

    case "ATTACHMENT_ADDED":
      return <Paperclip className={className} />;

    case "ATTACHMENT_DELETED":
      return <Trash2 className={className} />;

    case "ASSIGNEE_ADDED":
    case "ASSIGNEE_REMOVED":
      return <UserPlus className={className} />;

    default:
      return <Pencil className={className} />;
  }
}
