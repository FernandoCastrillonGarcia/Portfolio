"use client";

export default function DotGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <div
        className="absolute inset-0 animate-drift"
        style={{
          backgroundImage:
            "radial-gradient(circle, #E8E8E8 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.06,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(204,41,54,0.07), transparent 60%)",
        }}
      />
    </div>
  );
}
