"use client";

import { Search } from "lucide-react";

export function SearchBar({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="flex min-h-12 items-center gap-3 rounded-full border border-line bg-white px-4 shadow-sm">
      <Search className="size-4 text-muted" />
      <span className="sr-only">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent py-3 text-base outline-none"
      />
    </label>
  );
}
