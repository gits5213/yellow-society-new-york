import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeSearch(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matchesQuery(haystack: string, query: string) {
  const needle = normalizeSearch(query);
  if (!needle) return true;
  return normalizeSearch(haystack).includes(needle);
}
