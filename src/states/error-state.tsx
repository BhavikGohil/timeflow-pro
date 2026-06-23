import { Button } from "@/components/ui/button";

interface Props {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description = "Please try again",
  onRetry,
}: Props) {
  return (
    <div
      className="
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

      {onRetry && (
        <Button
          className="mt-4"
          onClick={onRetry}
        >
          Retry
        </Button>
      )}
    </div>
  );
}