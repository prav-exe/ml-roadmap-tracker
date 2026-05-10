const map = {
  done: { label: 'Completed', cls: 'bg-[color-mix(in_oklch,var(--accent-3)_12%,transparent)] border-[color-mix(in_oklch,var(--accent-3)_25%,transparent)] text-[var(--accent-3)]' },
  active: { label: 'In progress', cls: 'bg-[color-mix(in_oklch,var(--accent-1)_14%,transparent)] border-[color-mix(in_oklch,var(--accent-1)_30%,transparent)] text-[var(--accent-1)]' },
  locked: { label: 'Locked', cls: 'bg-[rgba(255,255,255,.025)] border-[var(--border-soft)] text-[var(--muted)]' },
  next: { label: 'Next up', cls: 'bg-[rgba(255,255,255,.04)] border-[var(--border-soft)] text-[var(--text-2)]' },
};

export default function StatusPill({ status }) {
  const m = map[status] || map.next;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border ${m.cls}`}>
      {m.label}
    </span>
  );
}
