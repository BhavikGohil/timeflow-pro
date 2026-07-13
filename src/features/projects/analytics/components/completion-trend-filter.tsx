import { Button } from "@/components/ui/button";

export function CompletionTrendFilter() {
  return (
    <div className="flex gap-2">
      <Button variant="default" size="sm">
        Daily
      </Button>

      <Button variant="outline" size="sm">
        Weekly
      </Button>
    </div>
  );
}
