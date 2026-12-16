export function LoadingState({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-10 text-muted" role="status">
      <span className="size-3 animate-pulse rounded-full bg-green" />
      {label}
    </div>
  );
}
