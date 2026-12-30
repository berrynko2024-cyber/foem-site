-- 회원 로그인 (2026-12-30) — 카카오·구글 로그인, 회원 전용 가격, 내 문의·주문 내역
-- 1단계(추가만, 언제 실행해도 안전) → 새 코드 배포 → 2단계(가격 열 공개 차단) 순서로 실행

-- ───────── 1단계 ─────────
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, -- 탈퇴하면 함께 삭제
  name TEXT NOT NULL,
  phone TEXT,
  is_over_14 BOOLEAN NOT NULL DEFAULT false,
  agreed_terms_at TIMESTAMPTZ,
  agreed_privacy_at TIMESTAMPTZ,
  marketing_agree BOOLEAN NOT NULL DEFAULT false,
  marketing_agreed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
-- 회원은 자기 정보만 보고·만들고·고칠 수 있다 (삭제는 탈퇴 API가 서버 키로)
CREATE POLICY "Members read own profile" ON profiles FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY "Members create own profile" ON profiles FOR INSERT TO authenticated WITH CHECK (id = auth.uid());
CREATE POLICY "Members update own profile" ON profiles FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

-- 문의·주문을 회원 계정에 연결 (탈퇴하면 연결만 끊기고 기록은 남음)
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE pending_orders ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS inquiries_user_id_idx ON inquiries(user_id);
CREATE INDEX IF NOT EXISTS orders_user_id_idx ON orders(user_id);

CREATE POLICY "Members read own inquiries" ON inquiries FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Members read own orders" ON orders FOR SELECT TO authenticated USING (user_id = auth.uid());

-- 공개 키로 직접 넣는 문의는 다른 회원 이름으로 넣을 수 없게 (사이트는 서버 키로 넣음)
DROP POLICY IF EXISTS "Anyone can submit inquiry" ON inquiries;
CREATE POLICY "Anyone can submit inquiry" ON inquiries FOR INSERT WITH CHECK (user_id IS NULL);

-- ───────── 2단계 (새 코드 배포 후) ─────────
-- 비회원(anon)은 가격 열(price, price_display)을 읽을 수 없다. 로그인 회원(authenticated)·서버 키는 그대로 읽음.
-- REVOKE SELECT ON artworks FROM anon;
-- GRANT SELECT (id, slug, title, title_ko, description, description_ko, currency, category, images, artist_id, artist_name,
--   stock, is_sold, year, medium, dimensions, orientation, emotions, artist_statement, created_at, series, fill_frame, not_for_sale)
--   ON artworks TO anon;
-- 되돌리기: GRANT SELECT ON artworks TO anon;
