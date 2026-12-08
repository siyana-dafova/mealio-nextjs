"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { searchSchema, type SearchFormValues } from "@/features/recipes/schema";

const INPUT_ID = "hero-search";
const ERROR_ID = "hero-search-error";

export function SearchForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: "" },
  });

  const error = errors.query?.message;

  const onSubmit = ({ query }: SearchFormValues) => {
    router.push(`/recipes?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      role="search"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-lg flex-col gap-1.5"
    >
      <Label htmlFor={INPUT_ID} className="sr-only">
        Search recipes by name
      </Label>
      <div className="flex items-center gap-2 rounded-full bg-background p-1.5 pl-4 shadow-sm ring-1 ring-border transition-shadow focus-within:ring-3 focus-within:ring-ring/40 has-[[aria-invalid=true]]:ring-destructive/60">
        <SearchIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
        />
        <Input
          id={INPUT_ID}
          type="search"
          placeholder="Search for recipes…"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? ERROR_ID : undefined}
          className="h-10 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent"
          {...register("query")}
        />
        <Button type="submit" className="h-10 rounded-full px-5">
          Search
        </Button>
      </div>
      <p
        id={ERROR_ID}
        className="min-h-5 pl-4 text-sm text-destructive"
        aria-live="polite"
      >
        {error}
      </p>
    </form>
  );
}
