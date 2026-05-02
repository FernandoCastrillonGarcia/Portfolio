type Variant = "live" | "research" | "production";

const styles: Record<Variant, string> = {
  live: "bg-green-500/10 text-green-400 border-green-500/30",
  research: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  production: "bg-orange-500/10 text-orange-400 border-orange-500/30",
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
