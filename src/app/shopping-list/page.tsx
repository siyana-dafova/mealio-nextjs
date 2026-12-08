import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shopping list – Mealio" };

export default function ShoppingListPage() {
  return (
    <h1 className="text-4xl text-primary">Shopping list</h1>
  );
}
