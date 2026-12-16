"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterPanel } from "@/components/ui/filter-panel";
import { SearchBar } from "@/components/ui/search-bar";
import type { Locale } from "@/config/site";
import { localePath } from "@/config/site";
import type { Messages } from "@/content/get-messages";
import { formatDate } from "@/lib/dates";
import { matchesQuery } from "@/lib/utils";
import type { NewsArticle } from "@/types/content";

export function NewsList({
  articles,
  locale,
  messages,
}: {
  articles: NewsArticle[];
  locale: Locale;
  messages: Messages;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const categories = Array.from(new Set(articles.map((article) => article.category)));
  const filtered = useMemo(
    () =>
      articles.filter(
        (article) =>
          (category === "all" || article.category === category) &&
          matchesQuery(`${article.title} ${article.summary}`, query),
      ),
    [articles, category, query],
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <SearchBar
            label={messages.common.search}
            placeholder={messages.common.searchPlaceholder}
            value={query}
            onChange={setQuery}
          />
        </div>
        <FilterPanel
          label={messages.news.category}
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: messages.common.all },
            ...categories.map((item) => ({
              value: item,
              label:
                messages.news.categories[item as keyof typeof messages.news.categories] ?? item,
            })),
          ]}
        />
      </div>
      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState title={messages.common.emptyTitle} body={messages.common.emptyBody} />
        </div>
      ) : (
        <ul className="mt-6 grid gap-4">
          {filtered.map((article) => (
            <li key={article.slug} className="rounded-2xl border border-line bg-white p-5">
              <p className="text-sm font-semibold text-green">{formatDate(article.date, locale)}</p>
              <h2 className="mt-2 font-display text-2xl">
                <Link
                  href={localePath(locale, `/news/${article.slug}/`)}
                  className="hover:text-green"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 leading-7 text-navy-soft">{article.summary}</p>
              <Link
                href={localePath(locale, `/news/${article.slug}/`)}
                className="mt-3 inline-block text-sm font-semibold text-green"
              >
                {messages.common.readMore}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
