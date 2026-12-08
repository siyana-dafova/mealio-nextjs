import { z } from "zod";
import { MAX_SEARCH_LENGTH, MIN_SEARCH_LENGTH } from "./constants";

export const searchSchema = z.object({
  query: z
    .string()
    .trim()
    .min(MIN_SEARCH_LENGTH, `Enter at least ${MIN_SEARCH_LENGTH} characters.`)
    .max(MAX_SEARCH_LENGTH, `Use at most ${MAX_SEARCH_LENGTH} characters.`),
});

export type SearchFormValues = z.infer<typeof searchSchema>;
