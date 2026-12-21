"use client";

import { useEffect, useRef } from "react";

// 글자마다 다른 높이에서 시작해 스크롤하면 한 줄로 맞춰지는 큰 제목
const OFFSETS = [-0.16, 0.1, -0.06, 0.18, -0.12, 0.06, 0.14, -0.1];

export default function HeroLetters({ lines, className = "" }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = window.innerHeight * 0.4;
      const left = 1 - Math.min(Math.max(window.scrollY / distance, 0), 1);
      el.style.setProperty("--stagger", (left * left).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={lines.join(" ")} className={className} style={{ fontFamily: "var(--font-oswald)" }}>
      {lines.map((line, l) => (
        <span key={line} aria-hidden="true" className="block whitespace-nowrap">
          {[...line].map((ch, i) => (
            <span
              key={i}
              className="inline-block whitespace-pre"
              style={{ transform: `translateY(calc(${OFFSETS[(i + l * 3) % OFFSETS.length]}em * var(--stagger, 0)))` }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
