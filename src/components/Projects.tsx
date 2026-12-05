import { projects } from "@/data/portfolio";
import { FeaturedProjectCard, ProjectCard } from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <Reveal>
        <SectionHeading id="projects" />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <FeaturedProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      {others.length > 0 && (
        <>
          <Reveal>
            <h3 className="mb-6 mt-16 text-center text-xl font-semibold text-forest-text">Other noteworthy projects</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
