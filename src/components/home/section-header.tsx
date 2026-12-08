import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

type SectionHeaderProps = {
  id: string;
  title: string;
  description?: string;
  href: string;
  linkLabel: string;
  icon?: React.ReactNode;
};

export function SectionHeader({
  id,
  title,
  description,
  href,
  linkLabel,
  icon,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div className="flex items-start gap-3">
        {icon}
        <div className="flex flex-col gap-1">
          <h2 id={id} className="text-2xl text-primary sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {linkLabel}
        <ArrowRightIcon aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
