"use client";

import { RotateCwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/features/recipes/errors";

type ErrorStateProps = {
  error: unknown;
  onRetry: () => void;
};

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
    >
      <p className="text-sm">{getErrorMessage(error)}</p>
      <Button variant="outline" size="sm" onClick={() => onRetry()}>
        <RotateCwIcon aria-hidden="true" />
        Retry
      </Button>
    </div>
  );
}
