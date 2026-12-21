"use client";

import { useSyncExternalStore } from "react";

export type Lang = "ko" | "en";
export const LANG_STORAGE_KEY = "foem-lang";
const EVENT = "foem-lang-change";

function read(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "ko";
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** placeholder처럼 <Bi>를 쓸 수 없는 곳(문자열)에서만 사용. 일반 글은 components/Bi.tsx */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "ko");
}

export function setLang(lang: Lang) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // 저장이 막힌 브라우저(시크릿 등)에서는 이번 방문에만 적용
  }
  window.dispatchEvent(new Event(EVENT));
}
