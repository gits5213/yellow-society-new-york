export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-dashed border-line bg-white px-6 py-12 text-center">
      <h2 className="font-display text-2xl text-navy">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl leading-7 text-muted">{body}</p>
    </div>
  );
}
