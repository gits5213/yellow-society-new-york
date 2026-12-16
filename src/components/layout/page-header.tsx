import type { Locale } from "@/config/site";
import { localePath } from "@/config/site";
import { Container } from "@/components/layout/container";
import Link from "next/link";

export function PageHeader({
  locale,
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  locale: Locale;
  eyebrow?: string;
  title: string;
  lede?: string;
  crumbs: { href?: string; label: string }[];
}) {
  return (
    <header className="border-b border-line bg-white">
      <Container className="py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {crumb.href ? (
                  <Link href={localePath(locale, crumb.href)} className="hover:text-green">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-navy">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow ? (
          <p className="mt-6 text-sm font-semibold tracking-[0.16em] text-green uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-4xl text-navy sm:text-5xl">{title}</h1>
        {lede ? <p className="mt-4 max-w-3xl text-lg leading-8 text-navy-soft">{lede}</p> : null}
      </Container>
    </header>
  );
}
