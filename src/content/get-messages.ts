import type { Locale } from "@/config/site";
import { messages as bn } from "@/content/bn/ui";
import { messages as en } from "@/content/en/ui";

export type Messages = typeof en;

export function getMessages(locale: Locale): Messages {
  return locale === "bn" ? bn : en;
}
