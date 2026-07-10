interface Props {
  type: string;
  field?: string | null;
  oldValue?: string | null;
  newValue?: string | null;
}

export function getActivityDescription({
  type,
  oldValue,
  newValue,
}: Props): string {
  switch (type) {
    case "CREATED":
      return "created the task";

    case "TITLE_CHANGED":
      return `changed the title from "${oldValue}" to "${newValue}"`;

    case "DESCRIPTION_CHANGED":
      return "updated the description";

    case "STATUS_CHANGED":
      return `changed status from "${oldValue}" to "${newValue}"`;

    case "PRIORITY_CHANGED":
      return `changed priority from "${oldValue}" to "${newValue}"`;

    case "DUE_DATE_CHANGED":
      return `changed due date from "${oldValue}" to "${newValue}"`;

    case "ASSIGNEE_ADDED":
      return `assigned "${newValue}"`;

    case "ASSIGNEE_REMOVED":
      return `removed assignee "${oldValue}"`;

    case "COMMENT_ADDED":
      return "added a comment";

    case "COMMENT_UPDATED":
      return "updated a comment";

    case "COMMENT_DELETED":
      return "deleted a comment";

    case "ATTACHMENT_ADDED":
      return `uploaded "${newValue}"`;

    case "ATTACHMENT_DELETED":
      return `deleted "${oldValue}"`;

    default:
      return "updated the task";
  }
}
