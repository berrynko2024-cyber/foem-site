import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * 한글/영어 글 한 쌍. 두 언어 모두 HTML에 들어가고(검색엔진이 읽음), 보이는 쪽은
 * <html data-lang>과 globals.css의 .lang-ko/.lang-en 규칙으로 정해진다.
 * 한쪽만 있으면 언어와 상관없이 그 글을 그대로 보여준다.
 */
export default function Bi({
  as: Tag = "span",
  ko,
  en,
  className = "",
  style,
}: {
  as?: ElementType;
  ko?: ReactNode;
  en?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  if (!ko || !en) {
    const only = ko || en;
    return only ? <Tag className={className} style={style}>{only}</Tag> : null;
  }
  return (
    <>
      <Tag lang="ko" className={`lang-ko ${className}`} style={style}>{ko}</Tag>
      <Tag lang="en" className={`lang-en ${className}`} style={style}>{en}</Tag>
    </>
  );
}
