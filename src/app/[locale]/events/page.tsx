import { Image } from "@/components/ui/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, localePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { events } from "@/lib/content";
import { formatDate, isOnOrAfterToday } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/events/",
    title: messages.events.title,
    description: messages.events.title,
  });
}

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const groups = [
    {
      title: messages.events.upcoming,
      items: events.filter((event) => event.date && isOnOrAfterToday(event.date) && !event.held),
    },
    {
      title: messages.events.past,
      items: events.filter((event) => !event.date || event.held || !isOnOrAfterToday(event.date!)),
    },
  ];

  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.events.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.events.title }]}
      />
      <Container className="space-y-12 py-12">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="font-display text-3xl">{group.title}</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {group.items.map((event) => (
                <li
                  key={event.id}
                  className="overflow-hidden rounded-3xl border border-line bg-white"
                >
                  {event.image ? (
                    <div className="relative aspect-[16/9]">
                      <Image src={event.image} alt="" fill className="object-cover" sizes="50vw" />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <p className="text-sm font-semibold text-green">
                      {event.date
                        ? formatDate(event.date, locale)
                        : `${event.year} · ${messages.events.undated}`}
                    </p>
                    <h3 className="mt-2 font-display text-2xl">
                      <Link href={localePath(locale, `/events/${event.slug}/`)}>
                        {event.title[locale]}
                      </Link>
                    </h3>
                    <p className="mt-2 leading-7 text-navy-soft">{event.summary[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
