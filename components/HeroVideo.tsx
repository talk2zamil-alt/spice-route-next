"use client";

import { useEffect, useRef, useState } from "react";

// The moving dish. It has no sound, and guests can stop it.
export default function HeroVideo({
  src,
  still,
  alt,
}: {
  src: string;
  still: string;
  alt: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    // Some guests ask their device for less movement: they see a still picture
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones only start a video by themselves when it is muted
    player.muted = true;
    // If the phone still says no, for example to save battery, the picture stays
    player.play().catch(() => {});
  }, []);

  function toggle() {
    const player = video.current;
    if (!player) return;
    if (player.paused) player.play().catch(() => {});
    else player.pause();
  }

  return (
    <div className="hero-dish">
      <video
        ref={video}
        className="hero-video"
        src={src}
        poster={still}
        width={900}
        height={900}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="hero-pause" onClick={toggle}>
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> the moving picture</span>
      </button>
    </div>
  );
}
