import type { Metadata } from "next";

export const metadata: Metadata = { title: "Weekly planner – Mealio" };

export default function PlannerPage() {
  return (
    <h1 className="text-3xl font-semibold tracking-tight">Weekly planner</h1>
  );
}
