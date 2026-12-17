"use client";

import { Button } from "@/shared/ui/button";
import { useHealth } from "../api/use-health";

export function HealthStatus() {
  const { isPending, isFetching, isError, refetch } = useHealth();

  return (
    <div className="flex flex-col items-start gap-4">
      <p role="status">
        {isPending
          ? "Memeriksa API…"
          : isError
            ? "API tidak tersedia"
            : "API terhubung"}
      </p>
      {isError && (
        <Button
          className="h-11 px-4"
          disabled={isFetching}
          onClick={() => refetch()}
        >
          Coba lagi
        </Button>
      )}
    </div>
  );
}
