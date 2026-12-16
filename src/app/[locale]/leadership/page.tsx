import { Image } from "@/components/ui/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { committees } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/leadership/",
    title: messages.leadership.title,
    description: messages.leadership.intro,
  });
}

export default async function LeadershipPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);

  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.leadership.title}
        lede={messages.leadership.intro}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.leadership.title }]}
      />
      <Container className="space-y-14 py-12">
        {committees.map((committee) => (
          <section key={committee.id}>
            <h2 className="font-display text-3xl">{committee.title[locale]}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-navy-soft">{committee.summary[locale]}</p>
            {committee.poster ? (
              <Image
                src={committee.poster}
                alt={committee.title[locale]}
                width={1600}
                height={900}
                className="mt-6 rounded-3xl border border-line"
              />
            ) : null}
            <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {committee.members.map((member) => (
                <li
                  key={member.id}
                  className="overflow-hidden rounded-2xl border border-line bg-white"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="20vw"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold tracking-wide text-red uppercase">
                      {member.role[locale]}
                    </p>
                    <h3 className="mt-1 text-base leading-5 font-semibold">{member.name}</h3>
                    {member.notes[0] ? (
                      <p className="mt-2 text-xs leading-5 text-muted">{member.notes[0]}</p>
                    ) : null}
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
