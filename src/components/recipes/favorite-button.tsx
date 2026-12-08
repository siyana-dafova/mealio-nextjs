import { HeartIcon } from "lucide-react";
import { cn } from "cn";

type FavoriteButtonProps = {
  recipeName: string;
  className?: string;
};

export function FavoriteButton({ recipeName, className }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-label={`Save ${recipeName} to favorites`}
      aria-pressed={false}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur transition-colors outline-none hover:text-terracotta focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <HeartIcon aria-hidden="true" className="size-4" />
    </button>
  );
}
