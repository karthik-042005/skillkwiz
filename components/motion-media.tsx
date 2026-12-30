"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// CSS cannot pause animated GIFs. Serve a still frame for reduced motion.
export function MotionImage({
  src,
  className,
}: {
  src: string;
  className: string;
}) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`${src}.webp`} />
      <Image src={`${src}.gif`} width={500} height={500} alt="" className={className} />
    </picture>
  );
}

export function BannerVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = video.current;
    if (!player) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motion.matches || document.hidden) {
        player.pause();
      } else {
        // The poster remains visible if autoplay is blocked.
        player.play().catch(() => {});
      }
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  return (
    <video
      ref={video}
      className="absolute inset-0 h-full w-full object-cover"
      aria-hidden="true"
      poster="/images/homepage/1.png"
      src="/images/homepage/banner_video.mp4"
      preload="none"
      muted
      loop
      playsInline
    />
  );
}

export function AboutVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [showPreview, setShowPreview] = useState(true);
  const [error, setError] = useState(false);
  const src = "/images/aboutpage/about_video.mp4";

  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative">
        <video
          ref={video}
          aria-label="How SkillKwiz works"
          className="aspect-video w-full rounded-xl bg-slate-950"
          src={src}
          controls
          playsInline
          preload="metadata"
          poster="/images/aboutpage/about-preview.webp"
          onPlay={() => setShowPreview(false)}
          onPlaying={() => setError(false)}
          onError={() => setError(true)}
        />
        {showPreview && !error && (
          <button
            type="button"
            className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#00418d] text-white shadow-lg hover:bg-blue-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white sm:size-16"
            aria-label="Play SkillKwiz introduction"
            onClick={() => {
              const player = video.current;
              if (!player) return;
              player.focus({ preventScroll: true });
              player.play().catch((reason: DOMException) => {
                if (reason.name !== "AbortError") setError(true);
              });
            }}
          >
            <Play className="ml-1 fill-current" />
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-center text-slate-800">
          Playback failed. <a href={src} className="underline">Open the video directly</a>
        </p>
      )}
    </div>
  );
}
