import { Image } from "@/components/ui/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import type { Locale } from "@/config/site";
import { localePath, mapQuery, siteConfig } from "@/config/site";
import type { Messages } from "@/content/get-messages";
import organization from "@/data/organization.json";

const links = [
  ["about", "/about/"],
  ["leadership", "/leadership/"],
  ["membership", "/membership/"],
  ["governance", "/governance/"],
  ["documents", "/documents/"],
  ["gallery", "/gallery/"],
  ["resources", "/resources/"],
  ["contact", "/contact/"],
  ["privacy", "/privacy/"],
  ["sitemap", "/sitemap/"],
] as const;

export function SiteFooter({ locale, messages }: { locale: Locale; messages: Messages }) {
  const address = organization.address;
  return (
    <footer className="mt-16 bg-navy text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src={organization.logo} alt="" width={64} height={64} className="size-16" />
            <div>
              <p className="font-display text-2xl">
                {locale === "bn" ? organization.bengaliName : siteConfig.shortName}
              </p>
              <p className="text-sm text-gold">{messages.common.established}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">
            {organization.slogan[locale]}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">
            {messages.common.office}
          </p>
          <address className="mt-3 text-sm leading-6 not-italic text-white/85">
            {address.line1}
            <br />
            {address.city}, {address.state} {address.postalCode}
          </address>
          <a
            className="mt-3 inline-block text-sm font-semibold text-gold"
            href={`https://maps.google.com/?q=${encodeURIComponent(mapQuery())}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {messages.common.map}
          </a>
          <p className="mt-4 text-sm text-white/70">{messages.home.noSocial}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          {links.map(([key, href]) => (
            <Link key={href} href={localePath(locale, href)} className="hover:text-gold">
              {messages.nav[key]}
            </Link>
          ))}
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs leading-5 text-white/60">
          <p>
            © {new Date().getFullYear()}{" "}
            {locale === "bn" ? organization.bengaliName : siteConfig.name} {messages.footer.legacy}
          </p>
          <p>
            {messages.footer.sponsoredBy}{" "}
            <a
              className="font-semibold text-gold hover:underline"
              href="https://gitsics.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Global iTech Solutions
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
