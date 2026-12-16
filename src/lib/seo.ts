import type { Metadata } from "next";
import type { Locale } from "@/config/site";
import { absoluteUrl, localePath, siteConfig } from "@/config/site";
import organization from "@/data/organization.json";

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
  const siteName = locale === "bn" ? organization.bengaliName : siteConfig.shortName;
  return {
    title: { absolute: `${title} · ${siteName}` },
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
      siteName,
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type: "website",
    },
  };
}
