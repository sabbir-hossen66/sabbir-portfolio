"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
};

type ProjectGalleryProps = {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
};

export function ProjectGallery({
  screenshots,
  projectTitle,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const count = screenshots.length;
  const active = screenshots[activeIndex] ?? screenshots[0];

  const goPrev = React.useCallback(
    () => setActiveIndex((prev) => (prev - 1 + count) % count),
    [count]
  );

  const goNext = React.useCallback(
    () => setActiveIndex((prev) => (prev + 1) % count),
    [count]
  );

  React.useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  if (!active) return null;

  return (
    <div className="space-y-3">
      <div className="group/preview relative overflow-hidden rounded-lg border border-border bg-muted/40">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Expand ${active.label} screenshot for ${projectTitle}`}
        >
          <Image
            src={active.src}
            alt={active.alt}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
            priority
          />
          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/60 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover/preview:opacity-100">
            <Expand className="h-3 w-3" />
            View
          </span>
        </button>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <div className="flex items-center justify-between border-t border-border/70 bg-background/85 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm">
          <span className="truncate font-medium text-foreground/85">
            {active.label}
          </span>
          <span className="shrink-0 font-mono text-[11px]">
            {activeIndex + 1} / {count}
          </span>
        </div>
      </div>

      {count > 1 && (
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${Math.min(count, 4)}, minmax(0, 1fr))`,
          }}
        >
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${shot.label}`}
              aria-pressed={idx === activeIndex}
              className={cn(
                "relative aspect-[16/10] overflow-hidden rounded-md border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                idx === activeIndex
                  ? "border-foreground ring-1 ring-foreground/40"
                  : "border-border opacity-65 hover:opacity-100"
              )}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="160px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot viewer`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-sm text-zinc-200">
              <span className="truncate font-medium">
                {projectTitle} — {active.label}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-zinc-400">
                  {activeIndex + 1} / {count}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close screenshot viewer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:bg-black/90"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:bg-black/90"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
