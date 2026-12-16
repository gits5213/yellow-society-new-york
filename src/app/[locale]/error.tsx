"use client";

import { usePathname } from "next/navigation";
import { ErrorState } from "@/components/ui/error-state";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  const pathname = usePathname();
  const found = pathname.split("/").find((part) => isLocale(part));
  const locale = found ?? "en";
  const messages = getMessages(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <ErrorState title={messages.common.errorTitle} body={messages.common.errorBody} />
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-navy px-5 py-3 font-semibold text-white"
      >
        {messages.common.retry}
      </button>
    </div>
  );
}
