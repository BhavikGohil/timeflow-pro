import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: Props) {
  return (
    <div
      className="
      flex
      flex-col
      items-center
      justify-center
      py-20
      text-center
      "
    >
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="text-muted-foreground mt-2">
        {description}
      </p>

      {actionLabel && (
        <Button
          className="mt-4"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}