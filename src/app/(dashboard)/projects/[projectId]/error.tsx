"use client";

interface Props {
  error: Error;

  reset: () => void;
}

export default function Error({
  error,
  reset,
}: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">
        Failed to load project
      </h2>

      <p>{error.message}</p>

      <button
        onClick={reset}
        className="rounded bg-primary px-4 py-2 text-primary-foreground"
      >
        Retry
      </button>
    </div>
  );
}