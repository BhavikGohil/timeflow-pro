import { Card, CardContent } from "@/components/ui/card";

interface Props {
  title: string;

  value: number;
}

export function TaskStatusSummary({ title, value }: Props) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground">{title}</p>

        <h3 className="mt-2 text-3xl font-bold">{value}</h3>
      </CardContent>
    </Card>
  );
}
