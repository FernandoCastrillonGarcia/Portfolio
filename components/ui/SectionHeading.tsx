export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-4xl md:text-5xl text-offwhite tracking-tight">
      {children}
    </h2>
  );
}
