import { TbExternalLink } from "react-icons/tb";
import { achievements } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <Reveal>
        <SectionHeading id="achievements" />
      </Reveal>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={(i % 4) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-forest-border bg-forest-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-dim">
                <span aria-hidden className="text-3xl">
                  {a.icon}
                </span>
                <h3 className="mt-4 font-semibold leading-snug text-forest-text">{a.title}</h3>
                <p className="mt-2 text-[15px] text-gold">{a.issuer}</p>
                {a.date && <p className="mt-1 font-mono text-[13px] text-forest-muted">{a.date}</p>}
                {a.url && (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[15px] text-gold underline-offset-4 hover:underline"
                  >
                    {a.linkLabel ?? "View credential"}
                    <TbExternalLink aria-hidden className="h-4 w-4" />
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
