import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { isLocale, localePath, siteConfig } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { albums, currentCommittee, documents, events, organization } from "@/lib/content";
import { formatDate, isOnOrAfterToday } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: messages.nav.home,
    description: organization.welcome[locale],
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const committee = currentCommittee();
  const leaders = committee.members.filter((member) =>
    ["ec26-president", "ec26-gs"].includes(member.id),
  );
  const upcoming = events.filter((event) => event.date && isOnOrAfterToday(event.date));
  const photos = albums[0]?.images.slice(0, 4) ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organization.legalName,
    alternateName: organization.bengaliName,
    foundingDate: String(organization.established),
    slogan: organization.slogan.en,
    url: siteConfig.url,
    logo: new URL(organization.logo, siteConfig.url).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: organization.address.line1,
      addressLocality: organization.address.city,
      addressRegion: organization.address.state,
      postalCode: organization.address.postalCode,
      addressCountry: "US",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-line bg-white">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-[auto_1fr] lg:py-16">
          <Image
            src={organization.logo}
            alt={organization.legalName}
            width={220}
            height={220}
            priority
            className="mx-auto size-44 sm:size-56"
          />
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-red uppercase">
              {messages.common.established}
            </p>
            <h1 className="mt-3 font-display text-4xl text-navy sm:text-6xl">
              {organization.legalName}
            </h1>
            <p className="mt-2 text-lg text-green">{organization.bengaliName}</p>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold tracking-wide text-navy uppercase">
              {organization.motto[locale].split(",").map((word) => (
                <span key={word}>{word.trim()}</span>
              ))}
            </p>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-navy-soft">
              “{organization.slogan[locale]}”
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/events/reunion-2026/")}
                className="rounded-full bg-green px-5 py-3 font-semibold text-white"
              >
                {messages.home.ctaReunion}
              </Link>
              <Link
                href={localePath(locale, "/membership/")}
                className="rounded-full border border-line bg-paper px-5 py-3 font-semibold"
              >
                {messages.home.ctaMembership}
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.4fr_0.8fr]">
        <section>
          <p className="text-sm font-semibold text-green">{messages.home.welcomeLabel}</p>
          <h2 className="mt-2 font-display text-3xl">{messages.home.publishedWelcome}</h2>
          {locale === "bn" ? (
            <div className="mt-4">
              <ApprovalNote>{messages.common.translationReview}</ApprovalNote>
            </div>
          ) : null}
          <p className="mt-4 text-lg leading-8 text-navy-soft">{organization.welcome[locale]}</p>
        </section>
        <section className="rounded-3xl bg-navy p-6 text-white">
          <h2 className="font-display text-2xl text-gold">{messages.home.upcoming}</h2>
          <ul className="mt-4 space-y-4">
            {upcoming.map((event) => (
              <li key={event.id}>
                <Link href={localePath(locale, `/events/${event.slug}/`)} className="block">
                  <span className="text-sm text-gold">
                    {event.date ? formatDate(event.date, locale) : event.year}
                  </span>
                  <span className="mt-1 block text-xl font-semibold">{event.title[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
      <section className="bg-white py-12">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl">{messages.home.leadership}</h2>
            <Link
              href={localePath(locale, "/leadership/")}
              className="text-sm font-semibold text-green"
            >
              {messages.common.readMore}
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {leaders.map((leader) => (
              <li
                key={leader.id}
                className="grid grid-cols-[96px_1fr] gap-4 rounded-2xl border border-line p-3"
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={leader.photo}
                    alt={leader.name}
                    fill
                    className="rounded-xl object-cover object-top"
                    sizes="96px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-red">{leader.role[locale]}</p>
                  <p className="mt-1 font-display text-2xl">{leader.name}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Container className="grid gap-6 py-12 md:grid-cols-3">
        <article className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-display text-2xl">{messages.home.membershipTitle}</h2>
          <p className="mt-3 leading-7 text-navy-soft">{messages.home.membershipBody}</p>
        </article>
        <article className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-display text-2xl">{messages.home.documentsTitle}</h2>
          <ul className="mt-3 space-y-2">
            {documents.slice(0, 4).map((document) => (
              <li key={document.id}>
                <Link href={localePath(locale, "/documents/")} className="font-semibold text-green">
                  {document.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-display text-2xl">{messages.home.resourcesTitle}</h2>
          <p className="mt-3 leading-7 text-navy-soft">{messages.resources.verify}</p>
          <Link
            href={localePath(locale, "/resources/")}
            className="mt-4 inline-block font-semibold text-green"
          >
            {messages.common.readMore}
          </Link>
        </article>
      </Container>
      <section className="bg-white py-12">
        <Container>
          <h2 className="font-display text-3xl">{messages.home.photosTitle}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {photos.map((photo) => (
              <li key={photo.id} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
