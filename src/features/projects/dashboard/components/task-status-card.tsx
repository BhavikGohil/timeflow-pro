import { Card, CardContent } from "@/components/ui/card";

interface Props {
  title: string;

  value: number;
}

export function TaskStatusCard({ title, value }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center p-5">
        <p className="text-sm text-muted-foreground">{title}</p>

        <h2 className="mt-2 text-3xl font-bold">{value}</h2>
      </CardContent>
    </Card>
  );
}
