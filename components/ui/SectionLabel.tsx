export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-sm text-accent tracking-tight">
      {children}
    </span>
  );
}
