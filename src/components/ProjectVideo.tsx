"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { TbPlayerPlayFilled } from "react-icons/tb";

type Source =
  | { kind: "none" }
  | { kind: "youtube"; id: string }
  | { kind: "loom"; id: string }
  | { kind: "file"; src: string };

/** Turns the `videoUrl` string from portfolio.ts into something we can render. */
export function parseVideoUrl(url?: string): Source {
  if (!url) return { kind: "none" };
  if (url.startsWith("/")) return { kind: "file", src: url };
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") return { kind: "youtube", id: u.pathname.slice(1) };
    if (host.endsWith("youtube.com") || host === "youtube-nocookie.com") {
      const v = u.searchParams.get("v");
      if (v) return { kind: "youtube", id: v };
      const m = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]+)/);
      if (m) return { kind: "youtube", id: m[1] };
    }
    if (host.endsWith("loom.com")) {
      const m = u.pathname.match(/\/(?:share|embed)\/([\w-]+)/);
      if (m) return { kind: "loom", id: m[1] };
    }
    if (/\.(mp4|webm)$/i.test(u.pathname)) return { kind: "file", src: url };
  } catch {
    /* fall through */
  }
  return { kind: "none" };
}

function PlayBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-12 w-12" : "h-16 w-16";
  return (
    <span
      className={`flex ${dim} items-center justify-center rounded-full border border-gold/50 bg-forest-bg/80 text-gold shadow-[0_0_30px_-6px_#D4B26A33] transition-transform duration-200 group-hover:scale-105`}
    >
      <TbPlayerPlayFilled aria-hidden className={size === "sm" ? "h-5 w-5" : "h-7 w-7"} />
    </span>
  );
}

/**
 * Video slot for a project card.
 * - empty url      → "Demo video coming soon" placeholder
 * - YouTube / Loom → click-to-load iframe (nothing heavy loads until clicked).
 *                    Optional `poster` shows a cover image from the video before it's clicked.
 * - /videos/x.mp4  → muted <video preload="none">, plays on click
 */
export default function ProjectVideo({
  url,
  poster,
  title,
  size = "md",
}: {
  url?: string;
  poster?: string;
  title: string;
  size?: "sm" | "md";
}) {
  const source = parseVideoUrl(url);
  const [active, setActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frame = "relative aspect-video w-full overflow-hidden rounded-lg border border-forest-border bg-forest-bg";

  if (source.kind === "none") {
    return (
      <div className={`${frame} flex flex-col items-center justify-center gap-3`}>
        <PlayBadge size={size} />
        <span className="font-mono text-[13px] text-forest-muted">Demo video coming soon</span>
      </div>
    );
  }

  if (source.kind === "file") {
    return (
      <div className={`${frame} group`}>
        <video
          ref={videoRef}
          src={source.src}
          preload="none"
          poster={poster}
          muted
          playsInline
          controls={active}
          className="h-full w-full object-cover"
          aria-label={`${title} demo video`}
        />
        {!active && (
          <button
            type="button"
            aria-label={`Play ${title} demo video`}
            className="absolute inset-0 flex items-center justify-center bg-forest-bg/45 transition-colors hover:bg-forest-bg/25"
            onClick={() => {
              setActive(true);
              void videoRef.current?.play();
            }}
          >
            <PlayBadge size={size} />
          </button>
        )}
      </div>
    );
  }

  const embed =
    source.kind === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`
      : `https://www.loom.com/embed/${source.id}?autoplay=1`;

  if (active) {
    return (
      <div className={frame}>
        <iframe
          src={embed}
          title={`${title} demo video`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`Play ${title} demo video`}
      className={`${frame} group block`}
    >
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
      )}
      {!poster && source.kind === "youtube" && (
        <Image
          src={`https://i.ytimg.com/vi/${source.id}/hqdefault.jpg`}
          alt=""
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-cover opacity-70 transition-opacity group-hover:opacity-90"
        />
      )}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-colors ${
          poster ? "bg-forest-bg/35 group-hover:bg-forest-bg/15" : ""
        }`}
      >
        <PlayBadge size={size} />
      </span>
    </button>
  );
}

