"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type EducationVideoProps = {
  src: string;
  label: string;
  playLabel: string;
  pauseLabel: string;
};

export function EducationVideo({
  src,
  label,
  playLabel,
  pauseLabel,
}: EducationVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      video.pause();
      setPlaying(false);
      return;
    }

    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      void video.play().then(() => setPlaying(true));
      return;
    }

    video.pause();
    setPlaying(false);
  }

  return (
    <button
      type="button"
      className="edu-video"
      onClick={togglePlayback}
      aria-label={playing ? pauseLabel : playLabel}
      data-reveal="image"
      style={{ "--reveal-delay": "180ms" } as CSSProperties}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
    </button>
  );
}
