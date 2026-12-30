"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";

export type MemberPriceRow = {
  id: string;
  price: number;
  price_display: string | null;
  currency: string | null;
};

type MemberState = {
  /** undefined = 확인 중, null = 비회원 */
  user: User | null | undefined;
  /** 가입 동의(약관·개인정보)를 마친 회원인지 */
  profileDone: boolean;
  refreshProfile: () => Promise<void>;
  getPrice: (artworkId: string) => Promise<MemberPriceRow | null>;
  signOut: () => Promise<void>;
};

const MemberContext = createContext<MemberState | null>(null);

// 같은 화면의 여러 작품 가격을 한 번에 불러오기 위한 묶음 요청
const cache = new Map<string, Promise<MemberPriceRow | null>>();
let queue: { id: string; resolve: (r: MemberPriceRow | null) => void }[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  const batch = queue;
  queue = [];
  timer = null;
  const ids = [...new Set(batch.map((b) => b.id))];
  getSupabaseBrowser()
    .from("artworks")
    .select("id, price, price_display, currency")
    .in("id", ids)
    .then(({ data }) => {
      const rows = new Map((data ?? []).map((r) => [r.id as string, { ...r, price: Number(r.price) || 0 } as MemberPriceRow]));
      batch.forEach((b) => b.resolve(rows.get(b.id) ?? null));
    });
}

function loadPrice(id: string) {
  if (!cache.has(id)) {
    cache.set(
      id,
      new Promise((resolve) => {
        queue.push({ id, resolve });
        if (!timer) timer = setTimeout(flush, 30);
      })
    );
  }
  return cache.get(id)!;
}

export default function MemberProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [profileDone, setProfileDone] = useState(false);

  const checkProfile = useCallback(async (u: User | null) => {
    if (!u) return setProfileDone(false);
    const { data } = await getSupabaseBrowser().from("profiles").select("agreed_terms_at").eq("id", u.id).maybeSingle();
    setProfileDone(Boolean(data?.agreed_terms_at));
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      checkProfile(data.user ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      cache.clear();
      checkProfile(u);
    });
    return () => sub.subscription.unsubscribe();
  }, [checkProfile]);

  const value = useMemo<MemberState>(
    () => ({
      user,
      profileDone,
      refreshProfile: () => checkProfile(user ?? null),
      // 가격 열은 DB에서 로그인한 회원만 읽을 수 있다 (비회원 요청은 빈 결과)
      getPrice: (id) => (user && profileDone ? loadPrice(id) : Promise.resolve(null)),
      signOut: async () => {
        await getSupabaseBrowser().auth.signOut();
        cache.clear();
      },
    }),
    [user, profileDone, checkProfile]
  );

  return <MemberContext.Provider value={value}>{children}</MemberContext.Provider>;
}

export function useMember() {
  const ctx = useContext(MemberContext);
  if (!ctx) throw new Error("useMember must be used inside MemberProvider");
  return ctx;
}
