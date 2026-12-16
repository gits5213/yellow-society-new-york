"use client";

import { Image } from "@/components/ui/image";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchBar } from "@/components/ui/search-bar";
import type { Messages } from "@/content/get-messages";
import { matchesQuery } from "@/lib/utils";
import type { Member } from "@/types/content";

const pageSize = 12;

export function MemberDirectory({ members, messages }: { members: Member[]; messages: Messages }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () =>
      members.filter((member) =>
        matchesQuery(
          `${member.name} ${member.registrationNumber} ${member.notes.join(" ")}`,
          query,
        ),
      ),
    [members, query],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);

  return (
    <div>
      <SearchBar
        label={messages.common.search}
        placeholder={messages.common.searchPlaceholder}
        value={query}
        onChange={(value) => {
          setQuery(value);
          setPage(1);
        }}
      />
      <p className="mt-4 text-sm text-muted">
        {filtered.length} / {members.length}
      </p>
      {visible.length === 0 ? (
        <div className="mt-6">
          <EmptyState title={messages.common.emptyTitle} body={messages.common.emptyBody} />
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((member) => (
            <li key={member.id} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-[3/4] bg-paper">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold tracking-wide text-green uppercase">
                  {messages.common.registration} {member.registrationNumber}
                </p>
                <h2 className="mt-1 text-base leading-5 font-semibold text-navy">{member.name}</h2>
                {member.notes[0] ? (
                  <p className="mt-2 text-xs leading-5 text-muted">{member.notes[0]}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={current} pages={pages} onPage={setPage} label={messages.common.pages} />
    </div>
  );
}
