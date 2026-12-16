import { Image } from "@/components/ui/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { formerPresidents } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/leadership/former-presidents/",
    title: messages.leadership.formerTitle,
    description: messages.leadership.formerIntro,
  });
}

export default async function FormerPresidentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);

  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.leadership.formerTitle}
        lede={messages.leadership.formerIntro}
        crumbs={[
          { href: "/", label: messages.nav.home },
          { href: "/leadership/", label: messages.nav.leadership },
          { label: messages.leadership.formerTitle },
        ]}
      />
      <Container className="py-12">
        <Image
          src={formerPresidents.poster}
          alt={messages.leadership.formerTitle}
          width={1600}
          height={900}
          className="rounded-3xl border border-line"
        />
        <ol className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {formerPresidents.people.map((person) => (
            <li key={person.id} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-[3/4]">
                <Image
                  src={person.photo}
                  alt={person.name}
                  fill
                  className="object-cover object-top"
                  sizes="25vw"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-muted">{person.order}</p>
                <h2 className="mt-1 font-semibold">{person.name}</h2>
                {person.notes[1] ? (
                  <p className="mt-2 text-xs leading-5 text-muted">{person.notes[1]}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
