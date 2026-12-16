export function ApprovalNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-2xl border border-gold bg-[#fff8e8] px-5 py-4 text-sm leading-6 text-navy">
      {children}
    </aside>
  );
}
