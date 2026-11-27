import { TbBrandGithub } from "react-icons/tb";
import { profile, site } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-forest-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 py-8 font-mono text-[13px] text-forest-muted sm:flex-row sm:gap-4">
        <p>
          Designed and built by {profile.name} · {site.year}
        </p>
        <a
          href={site.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
        >
          <TbBrandGithub aria-hidden className="h-4 w-4" />
          Source on GitHub
        </a>
      </div>
    </footer>
  );
}
