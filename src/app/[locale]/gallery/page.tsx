import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { GalleryBrowser } from "@/features/gallery/gallery-browser";
import { isLocale, withBasePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { albums } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/gallery/",
    title: messages.gallery.title,
    description: albums[0]?.description[locale] ?? messages.gallery.title,
  });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.gallery.title}
        lede={albums[0]?.description[locale]}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.gallery.title }]}
      />
      <Container className="py-12">
        <GalleryBrowser albums={albums} locale={locale} messages={messages} />
        <div className="mt-10 space-y-4">
          <video
            controls
            preload="none"
            className="w-full rounded-3xl bg-navy"
            src={withBasePath("/videos/memory.mp4")}
          />
          <video
            controls
            preload="none"
            className="w-full rounded-3xl bg-navy"
            src={withBasePath("/videos/ys-news-1.mp4")}
          />
          <video
            controls
            preload="none"
            className="w-full rounded-3xl bg-navy"
            src={withBasePath("/videos/ys-news-3.mp4")}
          />
        </div>
      </Container>
    </>
  );
}
