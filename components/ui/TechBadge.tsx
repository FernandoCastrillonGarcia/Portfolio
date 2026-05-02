export default function TechBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block font-mono text-xs px-3 py-1 rounded-full bg-badge-bg text-accent border border-accent/15 tracking-tight">
      {children}
    </span>
  );
}
