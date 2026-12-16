import type { Metadata } from "next";
import type { Locale } from "@/config/site";
import { absoluteUrl, localePath, siteConfig } from "@/config/site";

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
  const canonical = absoluteUrl(localePath(locale, path));
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl(localePath("en", path)),
        bn: absoluteUrl(localePath("bn", path)),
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
