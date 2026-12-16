import type { Locale } from "@/config/site";

export function formatDate(value: string, locale: Locale) {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function isOnOrAfterToday(value: string, now = new Date()) {
  const end = new Date(`${value}T23:59:59`);
  return end.getTime() >= now.getTime();
}
