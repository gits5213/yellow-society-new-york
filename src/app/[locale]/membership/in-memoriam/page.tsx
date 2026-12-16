import { Image } from "@/components/ui/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import memorials from "@/data/memorials.json";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/membership/in-memoriam/",
    title: messages.membership.memorialTitle,
    description: messages.membership.memorialBody,
  });
}

export default async function MemorialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.membership.memorialTitle}
        lede={messages.membership.memorialBody}
        crumbs={[
          { href: "/", label: messages.nav.home },
          { href: "/membership/", label: messages.nav.membership },
          { label: messages.membership.memorialTitle },
        ]}
      />
      <Container className="space-y-8 py-12">
        <Image
          src={memorials.banner}
          alt=""
          width={1200}
          height={400}
          className="mx-auto max-h-72 w-auto"
        />
        <EmptyState title={messages.common.emptyTitle} body={memorials.note} />
      </Container>
    </>
  );
}
