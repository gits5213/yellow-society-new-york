export const locales = ["en", "bn"] as const;

export type Locale = (typeof locales)[number];

export const siteConfig = {
  name: "Yellow Society New York, Inc.",
  shortName: "Yellow Society New York",
  established: 1994,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yellowsocietynewyork.org",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  localeLabels: { en: "English", bn: "বাংলা" } as const,
  address: {
    line1: "8765 Francis Lewis Blvd",
    city: "Queens Village",
    state: "NY",
    postalCode: "11427",
    country: "USA",
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localePath(locale: Locale, path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}/`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `/${locale}${withSlash}`;
}

export function swapLocale(pathname: string, next: Locale) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "en" || parts[0] === "bn") parts[0] = next;
  else parts.unshift(next);
  return `/${parts.join("/")}/`;
}

export function mapQuery() {
  const { line1, city, state, postalCode } = siteConfig.address;
  return `${line1}, ${city}, ${state} ${postalCode}`;
}
