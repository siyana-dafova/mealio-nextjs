import Link from "next/link";
import { Logo } from "./logo";
import { NAV_LINKS } from "./nav-config";

const FOOTER_LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS];

const linkClass =
  "rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-card/60">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-[1.6fr_1fr]">
        <div className="flex max-w-sm flex-col gap-3">
          <Logo />
          <p className="text-sm font-medium text-foreground">
            Good food. Better mood.
          </p>
          <p className="text-sm text-muted-foreground">
            Mealio helps you discover recipes, save the ones you love, plan
            your week and turn it into a shopping list.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="text-sm font-semibold">Explore</p>
          <ul className="flex flex-col gap-2">
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-2 px-4 py-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Mealio. All rights reserved.</p>
          <p>
            Recipe data from{" "}
            <a
              href="https://www.themealdb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              TheMealDB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
