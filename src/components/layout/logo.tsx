import { LeafIcon } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <LeafIcon aria-hidden="true" className="size-6 text-primary" />
      <span className="font-heading text-2xl leading-none text-primary">
        Mealio
      </span>
    </Link>
  );
}
