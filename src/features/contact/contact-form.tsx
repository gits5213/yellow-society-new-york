"use client";

import { useState } from "react";
import { z } from "zod";
import type { Messages } from "@/content/get-messages";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  subject: z.string().trim().min(1).max(160),
  message: z.string().trim().min(1).max(5000),
  companyWebsite: z.string().max(0),
});

export function ContactForm({ messages, endpoint }: { messages: Messages; endpoint: string }) {
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "failure">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(formData: FormData) {
    const parsed = schema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        fieldErrors[key] =
          key === "email" ? messages.contact.invalidEmail : messages.contact.required;
      }
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }
    setErrors({});
    if (!endpoint) {
      setStatus("pending");
      return;
    }
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      setStatus(response.ok ? "success" : "failure");
    } catch {
      setStatus("failure");
    }
  }

  return (
    <form
      action={onSubmit}
      className="space-y-4 rounded-2xl border border-line bg-white p-5"
      noValidate
    >
      <p className="text-sm leading-6 text-navy-soft">{messages.contact.pending}</p>
      <Field label={messages.contact.name} name="name" error={errors.name} />
      <Field label={messages.contact.email} name="email" type="email" error={errors.email} />
      <Field label={messages.contact.subject} name="subject" error={errors.subject} />
      <label className="block text-sm font-semibold">
        {messages.contact.message}
        <textarea
          name="message"
          required
          rows={6}
          className="mt-1 w-full rounded-2xl border border-line px-3 py-3 font-normal"
        />
        {errors.message ? (
          <span className="mt-1 block font-normal text-red">{errors.message}</span>
        ) : null}
      </label>
      <label className="absolute left-[-9999px] h-0 overflow-hidden">
        {messages.contact.honeypot}
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      <button
        type="submit"
        className="min-h-12 rounded-full bg-green px-5 font-semibold text-white"
      >
        {messages.contact.send}
      </button>
      {status === "pending" ? <p role="status">{messages.contact.pending}</p> : null}
      {status === "success" ? <p role="status">{messages.contact.success}</p> : null}
      {status === "failure" ? <p role="alert">{messages.contact.failure}</p> : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        name={name}
        type={type}
        required
        className="mt-1 min-h-12 w-full rounded-full border border-line px-4 font-normal"
      />
      {error ? <span className="mt-1 block font-normal text-red">{error}</span> : null}
    </label>
  );
}
