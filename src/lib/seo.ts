import type { Metadata } from "next";
import type { Locale } from "@/config/site";
import { localePath, siteConfig } from "@/config/site";

export function pageMetadata({
  locale,
  title,
  description,
  path,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = new URL(localePath(locale, path), siteConfig.url).toString();
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: new URL(localePath("en", path), siteConfig.url).toString(),
        bn: new URL(localePath("bn", path), siteConfig.url).toString(),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type: "website",
    },
  };
}
