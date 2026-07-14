interface Props {
  message?: string;
}

export function TimelineError({ message }: Props) {
  return (
    <div className="rounded-lg border border-destructive p-6 text-center">
      <h3 className="font-semibold">Unable to load timeline</h3>

      <p className="mt-2 text-sm text-muted-foreground">
        {message ?? "Something went wrong while loading timeline data."}
      </p>
    </div>
  );
}
