interface Props {
  total: number;
}

export function TaskStatusCenterLabel({ total }: Props) {
  return (
    <>
      <text
        x="50%"
        y="48%"
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-foreground text-3xl font-bold"
      >
        {total}
      </text>

      <text
        x="50%"
        y="58%"
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-muted-foreground text-sm"
      >
        Tasks
      </text>
    </>
  );
}
