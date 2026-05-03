type Variant = "live" | "research" | "production";

const styles: Record<Variant, string> = {
  live: "bg-success/10 text-success border-success/30",
  research: "bg-accent-cool/10 text-accent-cool border-accent-cool/30",
  production: "bg-accent-warm/10 text-accent-warm border-accent-warm/30",
};

export default function StatusPill({
  variant,
  children,
}: {
  variant: Variant;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-block font-mono text-[10px] px-2.5 py-1 rounded-full border tracking-wider ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
