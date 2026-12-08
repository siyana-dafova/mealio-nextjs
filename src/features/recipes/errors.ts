import { HttpError, InvalidResponseError, NetworkError } from "./api";

export function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return "Could not reach the recipe service. Check your connection.";
  }
  if (error instanceof HttpError) {
    return "The recipe service is not responding right now.";
  }
  if (error instanceof InvalidResponseError) {
    return "The recipe service sent data we could not read.";
  }
  return "Something went wrong while loading recipes.";
}
