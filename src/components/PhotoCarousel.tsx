"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { profile } from "@/data/portfolio";

const INTERVAL_MS = 4000;
const PLACEHOLDER_COUNT = 3;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function PhotoCarousel() {
  const photos = profile.photos;
  const count = photos.length || PLACEHOLDER_COUNT;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const touchX = useRef<number | null>(null);
  // Only the first photo loads up front (it's the LCP image); the rest wait until the page has loaded.
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") {
      const t = setTimeout(start, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  // Every index change re-creates this timeout, so arrows/dots/swipes restart the timer.
  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduced, count]);

  return (
    <div
      className="relative mx-auto aspect-[13/16] w-full max-w-[260px] overflow-hidden rounded-2xl border border-gold-dim bg-forest-card shadow-[0_0_40px_-12px_#D4B26A33]"
      role="region"
      aria-roledescription="carousel"
      aria-label={`Photos of ${profile.name}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
        >
          {photos[i] && (i === 0 || i === index || loadRest) ? (
            <Image
              src={photos[i].src}
              alt={photos[i].alt}
              style={{ objectPosition: photos[i].position ?? "50% 50%" }}
              fill
              sizes="260px"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              className="object-cover"
            />
          ) : photos[i] ? null : (
            <Placeholder variant={i} />
          )}
        </div>
      ))}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-dim bg-forest-bg/70 text-gold backdrop-blur transition-colors hover:bg-forest-bg"
          >
            <TbChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold-dim bg-forest-bg/70 text-gold backdrop-blur transition-colors hover:bg-forest-bg"
          >
            <TbChevronRight aria-hidden className="h-5 w-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-0.5 rounded-full bg-forest-bg/60 px-1.5 backdrop-blur">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    i === index ? "w-5 bg-gold" : "w-2 bg-forest-text/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Neutral placeholder slide until real photos are added to portfolio.ts. */
function Placeholder({ variant }: { variant: number }) {
  const positions = ["30% 20%", "70% 30%", "50% 80%"];
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2"
      style={{
        background: `radial-gradient(circle at ${positions[variant % 3]}, #D4B26A33, transparent 60%), #1B2A24`,
      }}
    >
      <span className="font-mono text-5xl font-semibold text-gold">AY</span>
      <span className="font-mono text-xs text-forest-muted">photo coming soon</span>
    </div>
  );
}
