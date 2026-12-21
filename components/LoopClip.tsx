"use client";

import { useEffect, useRef, useState } from "react";
import Bi from "@/components/Bi";

// 소리 없이 반복되는 짧은 영상. 화면에 보일 때만 재생하고, 움직임 줄이기 설정이면 멈춘 채로 둔다.
// controlClass: 멈춤 버튼의 위치와 색 (기본은 영상 오른쪽 아래)
export default function LoopClip({
  src, poster, label, controlClass = "bottom-3 right-3 bg-black/45 hover:bg-black/70 active:bg-black",
}: { src: string; poster: string; label: string; controlClass?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative w-full h-full">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        className={`absolute z-10 px-3 py-2 text-[11px] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268042] transition-colors duration-200 ${controlClass}`}
      >
        {playing ? <Bi ko="멈춤" en="Pause" /> : <Bi ko="재생" en="Play" />}
      </button>
    </div>
  );
}
