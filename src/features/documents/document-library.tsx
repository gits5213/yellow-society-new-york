"use client";

import { useMemo, useState } from "react";
import { FilterPanel } from "@/components/ui/filter-panel";
import { SearchBar } from "@/components/ui/search-bar";
import { EmptyState } from "@/components/ui/empty-state";
import { withBasePath, type Locale } from "@/config/site";
import type { Messages } from "@/content/get-messages";
import { matchesQuery } from "@/lib/utils";
import type { OrgDocument } from "@/types/content";

export function DocumentLibrary({
  documents,
  locale,
  messages,
}: {
  documents: OrgDocument[];
  locale: Locale;
  messages: Messages;
}) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(documents[0]?.id ?? "");
  const filtered = useMemo(
    () =>
      documents.filter((document) => {
        const categoryOk = category === "all" || document.category === category;
        const text = `${document.title[locale]} ${document.description[locale]}`;
        return categoryOk && matchesQuery(text, query);
      }),
    [category, documents, locale, query],
  );
  const selected = filtered.find((document) => document.id === active) ?? filtered[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="space-y-3">
        <SearchBar
          label={messages.common.search}
          placeholder={messages.common.searchPlaceholder}
          value={query}
          onChange={setQuery}
        />
        <FilterPanel
          label={messages.documents.category}
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: messages.common.all },
            { value: "constitution", label: messages.documents.constitution },
            { value: "forms", label: messages.documents.forms },
            { value: "magazines", label: messages.documents.magazines },
            { value: "meetings", label: messages.documents.meetings },
            { value: "events", label: messages.documents.events },
          ]}
        />
        <ul className="space-y-2">
          {filtered.length === 0 ? (
            <EmptyState title={messages.common.emptyTitle} body={messages.common.emptyBody} />
          ) : null}
          {filtered.map((document) => (
            <li key={document.id}>
              <button
                type="button"
                onClick={() => setActive(document.id)}
                className={`w-full rounded-2xl border px-4 py-3 text-left ${selected?.id === document.id ? "border-green bg-white" : "border-line bg-white/70"}`}
              >
                <span className="block font-semibold">{document.title[locale]}</span>
                <span className="mt-1 block text-sm text-muted">
                  {document.description[locale]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {selected ? (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <div>
              <h2 className="font-display text-2xl">{selected.title[locale]}</h2>
              <p className="text-sm text-muted">{messages.documents.preview}</p>
            </div>
            <a
              className="rounded-full bg-green px-4 py-2 text-sm font-semibold text-white"
              href={withBasePath(selected.file)}
              download
            >
              {messages.common.download}
            </a>
          </div>
          <iframe
            title={selected.title[locale]}
            src={withBasePath(selected.file)}
            className="h-[70vh] w-full bg-paper"
          />
        </div>
      ) : null}
    </div>
  );
}
