import { TbBrandGithub, TbExternalLink, TbFolder } from "react-icons/tb";
import type { Project } from "@/data/portfolio";
import Button from "./Button";
import ProjectVideo from "./ProjectVideo";
import { TagList } from "./Tag";

const card =
  "flex h-full flex-col rounded-xl border border-forest-border bg-forest-card transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-dim";

export function FeaturedProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className={`${card} p-5 sm:p-6`}>
      <ProjectVideo url={p.videoUrl} poster={p.videoPoster} title={p.title} />
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="font-mono text-[13px] text-gold">Featured project</span>
        {p.metric && (
          <span className="rounded-full border border-gold/60 bg-gold-dim px-3 py-0.5 font-mono text-[13px] font-medium text-gold">
            {p.metric}
          </span>
        )}
      </div>
      <h3 className="mt-2 text-xl font-semibold text-forest-text sm:text-2xl">{p.title}</h3>
      <p className="mt-3 text-forest-text/90">{p.oneLiner}</p>
      {p.summary && <p className="mt-3 text-forest-muted">{p.summary}</p>}
      {p.highlights.length > 0 && (
        <ul className="mt-4 space-y-2.5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-forest-muted">
              <span aria-hidden className="mt-0.5 shrink-0 text-gold">
                ▹
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}
      <TagList tags={p.tags} className="mt-5" />
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-3">
          {p.github && (
            <Button href={p.github} external variant="secondary" ariaLabel={`${p.title} on GitHub`}>
              <TbBrandGithub aria-hidden className="h-5 w-5" />
              GitHub
            </Button>
          )}
          {p.live && (
            <Button href={p.live} external ariaLabel={`${p.title} live demo`}>
              <TbExternalLink aria-hidden className="h-5 w-5" />
              Live demo
            </Button>
          )}
        </div>
        {p.live && p.liveNote && <p className="mt-3 font-mono text-[13px] text-forest-muted">{p.liveNote}</p>}
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className={`${card} p-5`}>
      <ProjectVideo url={p.videoUrl} poster={p.videoPoster} title={p.title} size="sm" />
      <div className="mt-5 flex items-center justify-between">
        <TbFolder aria-hidden className="h-8 w-8 text-gold" />
        <div className="flex items-center gap-1">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} on GitHub`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-forest-muted transition-colors hover:text-gold"
            >
              <TbBrandGithub aria-hidden className="h-5 w-5" />
            </a>
          )}
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title}: open link`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-forest-muted transition-colors hover:text-gold"
            >
              <TbExternalLink aria-hidden className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug text-forest-text">{p.title}</h3>
      {p.metric && <p className="mt-2 font-mono text-[13px] text-gold">{p.metric}</p>}
      <p className="mt-2 text-forest-muted">{p.oneLiner}</p>
      <TagList tags={p.tags} className="mt-auto pt-5" />
    </article>
  );
}
