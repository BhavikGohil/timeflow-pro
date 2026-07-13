import { ReactNode } from "react";

interface AnalyticsSectionProps {
  children: ReactNode;
}

export function AnalyticsSection({ children }: AnalyticsSectionProps) {
  return <section className="space-y-6">{children}</section>;
}
