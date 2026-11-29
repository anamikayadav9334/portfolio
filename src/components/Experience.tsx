import { TbExternalLink } from "react-icons/tb";
import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { TagList } from "./Tag";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <Reveal>
        <SectionHeading id="experience" />
      </Reveal>
      <ol className="relative ml-1.5 space-y-10 border-l border-gold/60 pl-6 sm:pl-10">
        {experience.map((job) => {
          const links = (job.links ?? []).filter((l) => l.url);
          return (
            <li key={`${job.role}-${job.dates}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-gold bg-forest-bg sm:-left-[47px]"
              />
              <Reveal>
                <article className="rounded-xl border border-forest-border bg-forest-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-dim sm:p-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-forest-text sm:text-xl">{job.role}</h3>
                      <p className="mt-0.5 font-medium text-gold">{job.company}</p>
                    </div>
                    <div className="font-mono text-sm text-forest-muted sm:text-right">
                      <p>{job.dates}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>
                  {job.project && (
                    <div className="mt-5">
                      <h4 className="text-[17px] font-semibold text-forest-text">{job.project.title}</h4>
                      <p className="mt-1.5 text-forest-text/90">{job.project.oneLiner}</p>
                      {job.project.problem && (
                        <p className="mt-3 text-forest-muted">
                          <span className="font-mono text-[13px] uppercase tracking-wider text-gold">Problem · </span>
                          {job.project.problem}
                        </p>
                      )}
                    </div>
                  )}
                  {job.bulletsLabel && (
                    <h4 className="mb-2 mt-5 font-mono text-[13px] uppercase tracking-wider text-forest-muted">
                      {job.bulletsLabel}
                    </h4>
                  )}
                  <ul className={`${job.bulletsLabel ? "" : "mt-5 "}space-y-2.5`}>
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-forest-muted">
                        <span aria-hidden className="mt-0.5 shrink-0 text-gold">
                          ▹
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {job.tags.length > 0 && (
                    <div className="mt-5">
                      <h4 className="mb-2 font-mono text-[13px] uppercase tracking-wider text-forest-muted">
                        Skills used
                      </h4>
                      <TagList tags={job.tags} />
                    </div>
                  )}
                  {job.tech && job.tech.length > 0 && (
                    <div className="mt-4">
                      <h4 className="mb-2 font-mono text-[13px] uppercase tracking-wider text-forest-muted">Tech</h4>
                      <TagList tags={job.tech} />
                    </div>
                  )}
                  {links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[15px] text-gold underline-offset-4 hover:underline"
                        >
                          {l.label}
                          <TbExternalLink aria-hidden className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
