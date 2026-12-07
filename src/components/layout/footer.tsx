export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 text-sm text-muted-foreground">
        <p>
          Mealio helps you discover recipes, save favorites, plan your week and
          build a shopping list. Recipe data from{" "}
          <a
            href="https://www.themealdb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            TheMealDB
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
