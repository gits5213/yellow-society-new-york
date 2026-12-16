import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { isLocale, locales, siteConfig } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import organization from "@/data/organization.json";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const name = locale === "bn" ? organization.bengaliName : siteConfig.shortName;
  return {
    title: { default: name, template: `%s · ${name}` },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);

  return (
    <div lang={locale}>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(locale)}`,
        }}
      />
      <a className="skip-link" href="#content">
        {messages.skip}
      </a>
      <SiteHeader locale={locale} messages={messages} />
      <main id="content">{children}</main>
      <SiteFooter locale={locale} messages={messages} />
      <BackToTop label={locale === "bn" ? "উপরে" : "Back to top"} />
    </div>
  );
}
