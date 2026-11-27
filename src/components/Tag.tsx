export default function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-md bg-forest-card px-2.5 py-1 font-mono text-[13px] leading-5 text-gold">
      {children}
    </li>
  );
}

export function TagList({ tags, className = "" }: { tags: string[]; className?: string }) {
  if (!tags.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
