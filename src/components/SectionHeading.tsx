import { sections, type SectionId } from "@/data/portfolio";

export default function SectionHeading({ id }: { id: Exclude<SectionId, "about"> }) {
  const s = sections.find((x) => x.id === id);
  if (!s || !("number" in s)) return null;
  return (
    <div className="mb-10 flex items-center gap-4">
      <h2 id={`${id}-heading`} className="flex items-baseline gap-3 text-2xl font-semibold text-forest-text sm:text-3xl">
        <span className="font-mono text-sm font-normal text-gold sm:text-base">
          {s.number} ·
        </span>
        {s.title}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-forest-border" />
    </div>
  );
}
