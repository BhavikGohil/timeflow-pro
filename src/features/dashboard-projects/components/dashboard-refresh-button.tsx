"use client";

import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";

export function DashboardRefreshButton() {

  const queryClient = useQueryClient();

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["project-dashboard"],
    });
  };

  return (
    <Button variant="outline" size="sm" onClick={handleRefresh}>
      <RefreshCw className="mr-2 size-4" />
      Refresh
    </Button>
  );
}
