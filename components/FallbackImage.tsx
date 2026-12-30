"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** 사진 파일이 없을 때 깨진 아이콘 대신 빈 칸 + 작은 FOEM 글자 (부모는 relative + 크기 지정) */
export default function FallbackImage(props: ImageProps) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-[#F2F2F2] text-[10px] tracking-[0.3em] text-[#BDBDBD]" aria-label={String(props.alt)}>
        FOEM
      </span>
    );
  }
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} onError={() => setBroken(true)} />;
}
