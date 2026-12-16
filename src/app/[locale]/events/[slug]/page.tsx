import { Image } from "@/components/ui/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, locales, withBasePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { events } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => events.map((event) => ({ locale, slug: event.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const event = events.find((item) => item.slug === slug);
  if (!event) return {};
  return pageMetadata({
    locale,
    path: `/events/${slug}/`,
    title: event.title[locale],
    description: event.summary[locale],
  });
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={event.date ? formatDate(event.date, locale) : String(event.year)}
        title={event.title[locale]}
        lede={event.summary[locale]}
        crumbs={[
          { href: "/", label: messages.nav.home },
          { href: "/events/", label: messages.nav.events },
          { label: event.title[locale] },
        ]}
      />
      <Container className="space-y-6 py-12">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title[locale]}
            width={1200}
            height={1600}
            className="max-h-[80vh] w-auto rounded-3xl border border-line"
          />
        ) : null}
        {event.location ? <p className="text-lg font-semibold">{event.location[locale]}</p> : null}
        <p className="text-navy-soft">{messages.events.noTime}</p>
        {locale === "bn" ? (
          <p className="text-sm text-muted">{messages.common.translationReview}</p>
        ) : null}
        {event.video ? (
          <video
            controls
            preload="none"
            className="w-full rounded-3xl bg-navy"
            src={withBasePath(event.video)}
          >
            {messages.events.video}
          </video>
        ) : null}
      </Container>
    </>
  );
}
