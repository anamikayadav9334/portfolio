import { skills } from "@/data/portfolio";
import { icons } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <Reveal>
        <SectionHeading id="skills" />
        <div className="space-y-7">
          {skills.map((group) => (
            <div key={group.group} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-6">
              <h3 className="pt-1.5 font-mono text-sm uppercase tracking-wider text-forest-muted">{group.group}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => {
                  const Icon = icons[skill.icon];
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2 rounded-full border border-forest-border bg-forest-card px-3.5 py-1.5 text-[15px] text-forest-text transition-colors hover:border-gold-dim"
                    >
                      <Icon aria-hidden className="h-4 w-4 shrink-0 text-gold" />
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
