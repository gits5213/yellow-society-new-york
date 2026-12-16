"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <ErrorState
        title="This page could not be shown"
        body="Refresh the page. এই পাতাটি এখন দেখানো যায়নি।"
      />
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-navy px-5 py-3 font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
