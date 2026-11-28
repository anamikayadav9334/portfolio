import { TbArrowRight, TbDownload } from "react-icons/tb";
import { profile } from "@/data/portfolio";
import Button from "./Button";
import PhotoCarousel from "./PhotoCarousel";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section
      id="about"
      aria-label="About"
      className="mx-auto grid min-h-[100svh] max-w-6xl scroll-mt-16 items-center gap-10 px-4 pb-16 pt-28 sm:px-6 md:grid-cols-[260px_1fr] md:gap-16 md:pt-16"
    >
      <PhotoCarousel />

      <div>
        <p className="font-mono text-[15px] text-gold">{profile.greeting}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-forest-text sm:text-5xl lg:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-semibold leading-snug text-forest-muted sm:text-2xl lg:text-[28px]">
          {profile.headline}
        </p>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-forest-muted">{profile.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {profile.resumeUrl && (
            <Button href={profile.resumeUrl} external>
              <TbDownload aria-hidden className="h-5 w-5" />
              Download resume
            </Button>
          )}
          <Button href="#projects" variant={profile.resumeUrl ? "secondary" : "primary"}>
            View projects
            <TbArrowRight aria-hidden className="h-5 w-5" />
          </Button>
        </div>

        <div className="-ml-3 mt-6">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
