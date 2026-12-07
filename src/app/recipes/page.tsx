import type { Metadata } from "next";

export const metadata: Metadata = { title: "Discover – Mealio" };

export default function DiscoverPage() {
  return (
    <h1 className="text-3xl font-semibold tracking-tight">Discover recipes</h1>
  );
}
