import type { CSSProperties, ReactNode } from "react";

type Tone = "neutral" | "cool" | "warm";
type Glow = "red" | "cool" | "warm" | "none";

const toneRgb: Record<Tone, string | null> = {
  neutral: null,
  cool: "77, 184, 232",
  warm: "232, 162, 58",
};

const glowRgb: Record<Glow, string | null> = {
  none: null,
  red: "204, 41, 54",
  cool: "77, 184, 232",
  warm: "232, 162, 58",
};

export default function Section({
  id,
  tone = "neutral",
  glow = "none",
  className = "",
  children,
}: {
  id: string;
  tone?: Tone;
  glow?: Glow;
  className?: string;
  children: ReactNode;
}) {
  const layers: string[] = [];
  const tRgb = toneRgb[tone];
  if (tRgb) {
    layers.push(
      `radial-gradient(60% 45% at 0% 50%, rgba(${tRgb}, 0.10), transparent 75%)`,
      `radial-gradient(60% 45% at 100% 50%, rgba(${tRgb}, 0.10), transparent 75%)`
    );
  }
  const gRgb = glowRgb[glow];
  if (gRgb) {
    layers.push(
      `radial-gradient(50% 50% at 50% 50%, rgba(${gRgb}, 0.04), transparent 75%)`
    );
  }

  const overlayStyle: CSSProperties | undefined =
    layers.length > 0 ? { backgroundImage: layers.join(", ") } : undefined;

  return (
    <section
      id={id}
      className={`anchor-offset relative isolate bg-bg ${className}`}
    >
      {overlayStyle && (
        <div
          aria-hidden
          style={overlayStyle}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      )}
      {children}
    </section>
  );
}
