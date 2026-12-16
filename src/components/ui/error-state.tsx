export function ErrorState({ title, body }: { title: string; body: string }) {
  return (
    <div
      className="rounded-[var(--radius-md)] border border-red/30 bg-white px-6 py-10"
      role="alert"
    >
      <h2 className="font-display text-2xl text-red">{title}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-navy-soft">{body}</p>
    </div>
  );
}
