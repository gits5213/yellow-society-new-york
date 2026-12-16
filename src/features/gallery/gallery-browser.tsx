"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useMemo, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FilterPanel } from "@/components/ui/filter-panel";
import type { Locale } from "@/config/site";
import type { Messages } from "@/content/get-messages";
import type { GalleryAlbum } from "@/types/content";

export function GalleryBrowser({
  albums,
  locale,
  messages,
}: {
  albums: GalleryAlbum[];
  locale: Locale;
  messages: Messages;
}) {
  const [albumId, setAlbumId] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const images = useMemo(() => {
    const selected = albumId === "all" ? albums : albums.filter((album) => album.id === albumId);
    return selected.flatMap((album) =>
      album.images.map((image) => ({ ...image, album: album.title[locale] })),
    );
  }, [albumId, albums, locale]);
  const index = images.findIndex((image) => image.id === open);
  const current = index >= 0 ? images[index] : null;

  function move(step: number) {
    if (!images.length || index < 0) return;
    const next = (index + step + images.length) % images.length;
    setOpen(images[next].id);
  }

  return (
    <div>
      <FilterPanel
        label={messages.gallery.album}
        value={albumId}
        onChange={setAlbumId}
        options={[
          { value: "all", label: messages.common.all },
          ...albums.map((album) => ({
            value: album.id,
            label: `${album.title[locale]}${album.year ? ` · ${album.year}` : ` · ${messages.common.undated}`}`,
          })),
        ]}
      />
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <li key={image.id}>
            <button
              type="button"
              className="block w-full text-left"
              onClick={() => setOpen(image.id)}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                <Image
                  src={image.src}
                  alt={image.alt[locale]}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </span>
              <span className="mt-2 block text-sm text-muted">
                {image.caption?.[locale] ?? image.album}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={current !== null} onOpenChange={(value) => !value && setOpen(null)}>
        {current ? (
          <DialogContent title={current.alt[locale]}>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={current.src}
                alt={current.alt[locale]}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-2 py-3 text-sm">
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full bg-white/10"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
                <span className="sr-only">Previous</span>
              </button>
              <p>{current.caption?.[locale] ?? current.alt[locale]}</p>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full bg-white/10"
                onClick={() => move(1)}
              >
                <ChevronRight />
                <span className="sr-only">Next</span>
              </button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}
