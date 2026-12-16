"use client";

import { Menu, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import type { Locale } from "@/config/site";
import { localePath, locales, siteConfig, swapLocale } from "@/config/site";
import type { Messages } from "@/content/get-messages";
import organization from "@/data/organization.json";

const links = [
  { href: "/", key: "home" },
  { href: "/about/", key: "about" },
  {
    href: "/leadership/",
    key: "leadership",
    children: [
      { href: "/leadership/", key: "current" },
      { href: "/leadership/former-presidents/", key: "former" },
    ],
  },
  {
    href: "/membership/",
    key: "membership",
    children: [
      { href: "/membership/", key: "membership" },
      { href: "/membership/directory/", key: "directory" },
      { href: "/membership/in-memoriam/", key: "memorial" },
    ],
  },
  { href: "/news/", key: "news" },
  { href: "/events/", key: "events" },
  {
    href: "/documents/",
    key: "documents",
    children: [
      { href: "/documents/", key: "documents" },
      { href: "/governance/", key: "governance" },
      { href: "/gallery/", key: "gallery" },
      { href: "/resources/", key: "resources" },
    ],
  },
  { href: "/contact/", key: "contact" },
] as const;

export function SiteHeader({ locale, messages }: { locale: Locale; messages: Messages }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const brand = locale === "bn" ? organization.bengaliName : siteConfig.shortName;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex min-h-[var(--header-height)] items-center gap-4 py-2">
        <Link href={localePath(locale)} className="flex min-w-0 items-center gap-3">
          <Image
            src={organization.logo}
            alt=""
            width={56}
            height={56}
            priority
            className="size-14"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-5 text-navy">{brand}</span>
            <span className="block truncate text-xs text-muted">{messages.common.established}</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {links.map((item) => (
            <div key={item.key} className="group relative">
              <Link
                href={localePath(locale, item.href)}
                className="block rounded-full px-2.5 py-2 text-sm font-semibold whitespace-nowrap text-navy hover:bg-white hover:text-green"
              >
                {messages.nav[item.key]}
              </Link>
              {"children" in item ? (
                <div className="invisible absolute top-full left-0 z-20 min-w-56 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-[var(--shadow-card)] transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={localePath(locale, child.href)}
                      className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-paper hover:text-green"
                    >
                      {messages.nav[child.key]}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div
          className="ml-auto flex shrink-0 rounded-full border border-line bg-white p-1 lg:ml-2"
          role="group"
          aria-label={messages.common.language}
        >
          {locales.map((code) => {
            const active = code === locale;
            return (
              <Link
                key={code}
                href={swapLocale(pathname, code)}
                hrefLang={code}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap ${
                  active ? "bg-green text-white" : "text-navy hover:text-green"
                }`}
              >
                {siteConfig.localeLabels[code]}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? messages.common.close : messages.common.menu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>
      {open ? (
        <nav className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-3">
            {links.map((item) => (
              <Link
                key={item.key}
                href={localePath(locale, item.href)}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-base font-semibold hover:bg-paper"
              >
                {messages.nav[item.key]}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
