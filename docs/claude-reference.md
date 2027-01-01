# FOEM 상세 참고 (2027-01-01 CLAUDE.md에서 옮김)

> 예전 CLAUDE.md 전체. 필요한 부분만 찾아 읽는다. 일부는 지난 내용일 수 있음 (작가 현황 표는 4명 기준, 지금은 CLAUDE.md의 8명이 맞음).


# FOEM 프로젝트 규칙

## ⚠️ 스크린샷 금지
- `screenshot.mjs` (Playwright) 실행 금지 — 컴퓨터 다운됨
- 사이트 확인은 `npm run dev` 후 사용자에게 `http://localhost:3000` 직접 열도록 안내

## 🚨 사이트 오류 시 체크리스트

**"클릭 안 됨 / 사진 없음 / 기능 안 됨" 같은 증상 → 1번부터 순서대로 확인**

1. **재배포 먼저**: 로컬 코드는 정상인데 라이브 사이트가 이상하면 → `npx vercel --prod`
   - 코드 변경 후 배포를 안 한 경우가 90%
   - 배포 전 `npm run build`로 오류 없는지 확인 (TypeScript 오류 등)
2. **로컬 확인**: `npm run dev` → `curl http://localhost:3000/[경로]` 또는 브라우저 직접 확인
3. **코드 버그**: 로컬도 안 되면 코드 문제

## 📋 전시(Exhibition) 데이터 관리 규칙

전시 추가·수정 시 반드시 확인:

| 항목 | 규칙 |
|------|------|
| **status** | 날짜 기준으로 정확히 유지. `endDate` 지나면 반드시 `"past"`로 변경 |
| **coverImage** | 파일이 실제로 존재하는지 확인. `public/exhibitions/{폴더명}/` 에 이미지 있어야 함 |
| **이미지 파일명** | 공백 금지 → 하이픈 사용 (`beyond-the-frame.jpg`) |

**전시 상태 업데이트 시점**: 사용자가 날짜 변경 요청할 때 또는 현재 날짜 기준 만료된 전시 발견 시

## 현재 진행 상태
- **Phase 2 완료**: 모든 페이지 UI 완성
- **Phase 3 미착수**: Stripe / Supabase 연동 필요 (`.env.local` 없음)
- **2025.05 추가 완료**: VideoGrid 개편 + 아티스트 페이지 재구성
- **2026.05 업데이트**: 아래 변경사항 참고
- **2026-12-09 세션 마감** — 이어서 할 일:
  - ✅ 12-15 e12 전시 `past`로 변경 완료 (DB 어드민 API + mockData)
  - ✅ Pretendard 사이트 전체 본문 적용 (2026-12-21)
  - 임하정 e12 출품작 마지막 "Positive" 이미지 없음 → 사진 받으면 `works`에 추가
  - 권영빈·김혜진 작가 프로필 없음 → 만들면 e12 works의 `artistSlug` 지정(→ Artist Page 버튼 자동 표시)
  - 어드민 폼에 입력란 없는 필드: 전시 `slug`·`works`, 아트페어 `bannerImage` → 필요 시 폼에 추가
  - 🔴 **Vercel 이미지 최적화 무료 한도 초과 (2026-12-10 발견)**: `/_next/image`가 **새 이미지**에 402 `OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED` 반환 (이미 변환된 기존 이미지는 정상). 유튜브 썸네일은 `unoptimized`로 해결함. 새 작품 업로드·새 전시 이미지도 깨질 수 있음 → 이미지 추가 후 반드시 `/_next/image?url=...&w=1200&q=75` 응답코드 확인. 근본 해결: Vercel Pro 결제 또는 `next.config.ts` `images.unoptimized: true`(사용자 결정 필요)
  - ⚪ **2027 작가 라인업 "준비 중" 블러 (2026-12-15 배포 → 2026-12-23 리뉴얼 공개로 끔)**: 메인(히어로·아트페어 아래 전부)·`/artists` 목록·`/shop`·`/video` 목록을 블러 + "2027 Artist Lineup / Coming Soon / 내년 작가 라인업을 준비 중입니다" 표시. 켜고 끄기는 `components/LineupComingSoon.tsx`의 `ARTIST_LINEUP_PREPARING`. 개별 작가 페이지는 그대로 열림
  - 사용자 할 일: Search Console 사이트맵 재제출 + `/exhibitions/until-now-from-here-2026` 색인 요청

- **2027 리뉴얼 공개 (2026-12-23 배포)** — 전/후 비교는 `docs/renewal-2027.md`. 새 메인 = `app/page.tsx`, 초록 푸터, 작가 8명, 라인업 블러 꺼짐(`ARTIST_LINEUP_PREPARING=false`). 정정훈(a10, junghoon-jung, 작품 w201~w210)·정회윤(a11, hoe-yoon-choung, 작품 w211~w220, 영상 없음)·임영수(a12, young-soo-lim, 작품 w221~w231, 영상 없음, 가격 비공개)·임세현(a13, se-hyun-yim, 작품 w232~w241, 가격 비공개)은 2026-12-23 DB에 등록함 (mockData에도 있음, DB `artworks.not_for_sale` 컬럼 추가함). 정정훈은 가격 표시 안 함(`priceDisplay: "비공개"` = DB `price_display` → 가격 자리를 비움, 문의 양식은 유지). 메인·`/shop` 목록·작가 페이지는 모든 작품 가격 숨김(판매 완료만 표시)·가격 필터 없음, 정회윤만 샵에서 제외(`lib/shopWorks.ts`). 정회윤은 **미판매**(`notForSale: true` → 가격·문의·장바구니 숨김, DB 등록 때 `not_for_sale` 컬럼 추가. `/shop` 목록에서는 자동 제외)

- **2026-12-28 작업 (이 세션)**:
  - ✅ SEO 커밋(구조화 데이터·`/llms.txt`·About FAQ·페이지별 한글 메타)을 리뉴얼 위에 다시 얹어 배포. 메인 제목 "FOEM 포엠 | 컨템포러리 아트 갤러리 · 2027 작가 8인", FAQ·llms.txt 작가 8인 기준. 가격 비공개·미판매 작품은 JSON-LD `VisualArtwork`(offer 없음)
  - ✅ 블로그·인스타 초안 프롬프트를 작가 8인·실제 아트페어 이력·가격 금지로 수정, 블로그 초안은 **보도자료 형식**으로 변경 (아래 "블로그·인스타 초안 메일")
  - 사용자 할 일: Search Console 사이트맵 제출 상태 "성공" 확인 + 메인·/artists·/about·새 작가 4명 페이지 색인 요청
  - 남은 것: 작품 상세 페이지 가격·장바구니 노출 여부 결정, 블로그 시험 메일 발송 여부(사용자 답 대기)
  - 로컬 브랜치: 배포 기준은 `origin/main`. 옛 `seo-geo`(984d8b2)·`renewal-2027`·`seo-2027`은 이미 main에 들어감 → 새 작업은 origin/main에서 시작

- **2026-12-30 디자인 통일 (배포 1bee5e2)**: Insights·전시·아트페어 = 흰 바탕(상단 메뉴줄은 크림 유지) + Shop과 같은 제목(작은 회색 "FOEM ○○" + 큰 Oswald 제목). 전시·아트페어는 **가장 최신 1개만 크게 + 나머지 한 줄 목록**(사진|제목|장소|기간). 상단 Instagram·YouTube·카트는 아이콘. 메인의 Insights 영역은 삭제(사용자: "담백하게")
  - 흰 페이지는 `bg-white -mb-24`로 푸터 위 크림 띠를 덮음. 사진 없으면 `components/FallbackImage.tsx`가 회색 빈 칸 표시
  - 전시 사진 파일이 원래 없는 전시 3개: Field of Emotions(e1)·Layered Light(e5)·Golden Ground(e6) → 사진 받으면 넣기
  - 이미지 변환 한도 때문에 전시·아트페어 이미지 `sizes`는 예전 값 유지 (바꾸면 새 변환 → 402)
  - 회원 로그인은 브랜치 `member-login`에 따로 있음 (배포 보류)

## 네비게이션 구조 (2026.05 기준)
좌측: Home / Video / Artists / Art Fair / Exhibitions / Consulting / Shop / Insights / About / Join (항목을 더 늘리면 1280px에서 넘칠 수 있음)
우측: Email / Instagram / Cart

## 디자인 기준 (네오 미니멀리즘 — 2025.05)
- 배경색: `#F6F4EB` (따뜻한 크림)
- 메인 텍스트: `#268042` (에메랄드 그린) — 내비게이션 포함 전체
- 보조 텍스트: `#5a9e72` (연한 그린)
- 구분선: `#d4e8da` (그린 틴트)
- 헤더: 테두리 없음, 좌우 분할 네비 (좌: Home/Shop/Artists, 우: Email/Instagram/Cart)
- 폰트: Oswald 700 (대형 타이틀) + Playfair Display (작가·작품명) + Pretendard (본문, 한글·영문)
- 히어로: 풀스크린, 중앙 정렬, FIELD OF EMOTIONS (Oswald 18vw, tracking -0.02em)

## 콘텐츠
- Betty Moon 유튜브: `https://www.youtube.com/@bettymoonstudio` (추후 변경 예정)
- 목데이터: `lib/mockData.ts`

## 서버 실행
```bash
cd /Users/ko/Projects/foem-site && npm run dev
```

## YouTube 썸네일 자동화 패턴
- `ArtistVideo.url` = YouTube watch URL (`https://www.youtube.com/watch?v=ID`)
- `youtubeId` 필드 없음 — 컴포넌트 내 `extractYoutubeId(url)` 함수로 자동 추출
- 정규식: `/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/`
- 기본 동작(썸네일 필드 미지정 시): `hqdefault.jpg`(480x360)로 먼저 시도 → 로드 실패(에러) 시에만 런타임에 `maxresdefault.jpg`로 전환
- **주의**: `hqdefault`는 저해상도라서 VideoGrid의 피처드(전체폭) 슬롯처럼 큰 영역에 표시되면 확대되며 화질이 깨져 보임(블러/픽셀化). 에러가 나지 않는 한 자동으로 고화질로 안 바뀜.

### ⚠️ 새 아티스트 영상 추가할 때마다 반드시 할 것
1. `mockData.ts`의 `artistVideos`에 새 항목 추가 (id, artistId, artistSlug, artistName, title, url)
2. **아래 명령으로 고화질 썸네일 존재 여부 확인**:
   ```bash
   curl -s -o /dev/null -w "%{size_download}\n" "https://img.youtube.com/vi/{videoId}/maxresdefault.jpg"
   ```
3. **다운로드 크기가 15KB 이상**이면 진짜 HD 썸네일 → mockData 항목에 `thumbnail` 필드로 명시 지정:
   ```ts
   thumbnail: "https://img.youtube.com/vi/{videoId}/maxresdefault.jpg",
   ```
4. **15KB 미만**이면 SD 영상이라 `maxresdefault`가 검정 빈 이미지일 가능성 높음 → `thumbnail` 필드 생략하고 기본 `hqdefault` 폴백 그대로 둠
- 위치: `components/VideoGrid.tsx`, `components/VideoPlayer.tsx`

## VideoGrid 구조 (홈페이지)
- 파일: `components/VideoGrid.tsx`
- 레이아웃: 피처드(전체폭) + 하단 비대칭 [2fr | 1fr]
- 데이터: `artistVideos[0]` 피처드, `[1]` 하단좌측, `[2]` 하단우측
- 크기: `max-w-[65vw] mx-auto`
- 클릭 → 아티스트 페이지 이동 (`/artists/[artistSlug]`) — 모달 없음
- `ArtistVideo` 타입에 `artistSlug` 필드 필수

## 아티스트 페이지 구조 (`/artists/[slug]`)
- 파일: `app/artists/[slug]/page.tsx` (서버 컴포넌트)
- 레이아웃 순서: 대형 영상 → 프로필(사진+소개) → 작품 6개 그리드
- 영상 플레이어: `components/VideoPlayer.tsx` (클라이언트 컴포넌트 분리 필수)
- `VideoPlayer`는 썸네일 클릭 시 iframe 인라인 재생
- 작품: `getArtworksByArtist(id).slice(0, 6)`, 클릭 → `/shop/[id]`

## 아티스트 프로필 사진
- 위치: `public/artists/` 폴더
- 파일명 규칙: `{slug}.jpg` (소문자, 하이픈)
- 현재: `betty-moon.jpg` ✅, `uiyeong-park.jpg` ✅, Sora Kim ⏳ (플레이스홀더)
- mockData slug: betty-moon, uiyeong-park, sora-kim

## mockData 헬퍼 함수
- `getVideosByArtist(artistId)` — 아티스트별 영상 필터링
- `getArtworksByArtist(artistId)` — 아티스트별 작품 필터링
- `getArtistBySlug(slug)` — slug로 아티스트 조회

---

## 2026.05 변경사항

### 작품 데이터 규칙
- 사진작가는 **Betty Moon 1명** — 나머지 작가 작품은 `category: "painting"` 또는 `"craft"`
- Uiyeong Park 작품: `category: "painting"` (Archival pigment print이나 photo 아님)
- 작품 파일명 규칙: `{작품명-소문자-하이픈}.jpg` (원본 파일명 보존 금지)
- 작품 이미지 위치: `public/artworks/{artist-slug}/`

### Artwork 타입 추가 필드
- `orientation?: 'portrait' | 'landscape' | 'square'` — 명시하지 않으면 세로(portrait) 기본값
  - `landscape`: 가로형 — 컨테이너 `aspect-[3/2]`, 이미지 `object-contain`
  - `square`: 정방형 — 컨테이너 `aspect-square`, 이미지 `object-contain`
  - 없음(portrait): 세로형 — 컨테이너 `aspect-[4/5]`, 이미지 `object-cover`
  - **적용 파일**: `app/shop/page.tsx`, `app/shop/[id]/page.tsx`, `app/artists/[slug]/page.tsx`, `app/page.tsx`
- `priceDisplay?: string` — 달러 등 원화 외 통화 표시 시 사용 (예: `"$2,100"`)
  - 메인/작가 페이지: `priceDisplay` 있으면 그대로 표시, 없으면 `원화` 포맷
  - 상세 페이지: `isSold`이면 "Sold Out" 표시

### Shop 페이지 (`app/shop/page.tsx`)
- 필터 순서: All → Photography → Painting → Craft
- Sold 표시: 이미지 오버레이 ❌ → 좌상단 검정 뱃지 "Sold"
- 가격란: `isSold`여도 가격 표시 (`priceDisplay` 우선)

### 작가 페이지 (`app/artists/[slug]/page.tsx`)
- 작품 순서: **최신 추가순** (`[...getArtworksByArtist(id)].reverse().slice(0, 6)`)
- 영상 없을 때: `aspect-video` 영역에 "준비중입니다" 표시
- Sold 표시: 좌상단 검정 뱃지 통일
- 가격란: `isSold`이면 "Sold Out", `priceDisplay` 있으면 그대로, 없으면 원화

### 현재 작가 현황 (2026-12-17 기준 — 4명)
| ID | slug | medium | 작품 | 영상 |
|----|------|--------|------|------|
| a1 | betty-moon | photography | ✅ 10개 | ✅ (v7, v1) |
| a6 | byeong-gwan-seo | sculpture | ✅ 15개 | ✅ (v6) |
| a7 | jae-eun-jeong | painting | ✅ 16개 (Interval 10 + 구조와 속력 6) | ⏳ |
| a8 | young-jae-lee | glass | ✅ 12개 | ✅ (v2) |

- **2026-12-17 사이트에서 내린 작가 (사용자 요청)**: 박의영(a2), 하린(a4), 박성은(a5), 임하정(a9) — 프로필·작품 46점·영상 3개 삭제. 지난 전시·아트페어 참여작가 이름과 e12 출품작 기록은 유지
  - 복구: DB 행은 `/Users/ko/Projects/foem-backups/2026-12-17-removed-artists/`(artists·artworks·exhibition-e12·art-fairs-artwork-ids JSON), 코드(mockData 프로필·작품·영상, `lib/seo.ts` 문구)는 커밋 `d8b5ec4` 직전 버전. 사진은 `public/artists`·`public/artworks`와 Storage에 그대로 있음 → **삭제 금지**

### 작품 없는 작가 처리
- `artworkCount: 0`으로 설정
- 아티스트 페이지: Works 섹션에 "준비중입니다" 박스 표시
- 프로필 카운트: "Works coming soon"
- **작품 삭제 시 작가 프로필은 절대 삭제하지 말 것**

### Art Fair 페이지 (`app/art-fair/page.tsx`)
- 탭 없음 — 전체를 한 페이지에 표시
- 정렬: current → upcoming → past
- 카드 좌상단에 상태 뱃지 표시
- VIP 프리뷰 날짜: `previewDate` 필드 (선택)

### Art Fair 사진 폴더 규칙
- 경로: `public/art-fairs/{fair-slug}/cover.jpg` (또는 poster.png)
- 현재 폴더: positions-berlin-2026, artankara-2026, hong-kong-2026, bank-art-fair-2026-spring, seoul-art-show-2025, aqua-art-miami-2025, art-karlsruhe-2027

### 현재 Art Fair 데이터 (DB `art_fairs` 기준, 2026-12-06)
| ID | slug | 이름 | 기간 | 상태 |
|----|------|------|------|------|
| f10 | art-karlsruhe-2027 | art KARLSRUHE 2027 (Messe Karlsruhe) | 2027-02-18 ~ 02-21 | upcoming — **참여작가 미정(`artists: []`)** |
| f9 | positions-berlin-2026 | Positions Berlin Art Fair 2026 | 2026-09 | past |
| f5 | affordable-art-fair-hong-kong-2026 | Affordable Art Fair Hong Kong 2026 | 2026-05 | past |
| f7 | bank-art-fair-2026-spring | BANK Art Fair 2026 Spring | 2026-04 | past |
| f4 | artankara-2026 | ARTANKARA 2026 | 2026-03 | past |
| f8 | seoul-art-show-2025 | Seoul Art Show 2025 | 2025-12 | past |
| f6 | aqua-art-miami-2025 | AQUA Art Miami 2025 | 2025-12 | past |

- 참여작가가 아직 없으면 `artists: []`로 등록 가능 → 목록 "Artists to be announced", 상세 "To be announced"로 표시됨

### Art Fair 항목 추가 시 필요 정보
- 이름, venue, location, 참가 작가, 시작일/종료일, status, 대표사진
- 선택: boothNumber, previewDate, description

### Exhibitions 페이지 (`app/exhibitions/page.tsx`)
- 탭: Current / Upcoming / Past
- 데이터: Supabase `exhibitions` 테이블 (mockData는 폴백)
- 표시: `title`(큰 제목) + `titleEn`(녹색 부제, 선택). `venue`/`location`이 비어 있으면(`venue: null`, `location: ""`) 장소 줄을 숨기고 날짜만 표시
- 최신 추가: **e12 "UNTIL NOW, FROM HERE"** / 부제 FOEM GROUP EXHIBITION 2026 / 2026-12-09 ~ 12-14 / 장소 의도적으로 비움(사용자 요청) / 포스터 `public/exhibitions/until-now-from-here-2026/poster-v2.png`
  - 참여작가 7명: Betty Moon, Young Jae Lee, Byeong Gwan Seo, Ha Jeong Lim, Jae Eun Jeong, Youngbeen Kwon, Hyejin Kim (뒤 2명은 작가 프로필 없음)
  - status: 12-09 current → 12-15 `past` 완료 ✅
  - 상세 상단 배너: `hero.jpg`(가로형, `heroImage`) / 서문: `description` 필드 / 한글 부제 `subtitleKo` "함께해서 고마웠던 한 해"
  - 참여작가는 `"Betty Moon (베티문)"` 형식(영문+한글) — 검색 노출용
- 전시 `subtitleKo`(DB `subtitle_ko`, 2026-12-09 추가): 상세 페이지 녹색 영문 부제 아래 표시 + `<title>`·메타 설명에 포함. 어드민 폼 "한글 부제" 입력란
- 전시 `works`(DB `works` JSONB, 2026-12-09 추가): 작가별 출품작 목록 `[{artist, artistKo, artistSlug?, items:[{title, medium, dimensions, year, image?}]}]` → 상세 페이지 "Works" 섹션(작은 썸네일, **가격 표시 안 함**, 샵과 무관). 어드민 폼에는 입력란 없음 → DB 직접 수정
  - e12 출품작 57점 / 이미지 `public/exhibitions/until-now-from-here-2026/works/{artist-slug}-{nn}.jpg` (원본: 바탕화면 룩인사이드 갤러리 폴더 PDF). 임하정 마지막 Positive는 이미지 없음(점선 박스)
- 전시 상세 URL (slug) — 2026-12-09: `exhibitions.slug` 컬럼 (DB + mockData). 형식 `{영문-제목}-{연도}` (`until-now-from-here-2026`, `betty-moon-beyond-the-frame-2026`). 10개 전시 모두 지정
  - 링크는 항상 `exhibitionPath(ex)` (`lib/exhibitionPath.ts`) 사용 — `/exhibitions/${ex.id}` 직접 쓰지 말 것
  - 예전 id 주소(`/exhibitions/e12`)는 slug 주소로 308 이동. 새 전시 추가 시 slug도 DB에 지정 (어드민 폼엔 입력란 없음)
  - ⚠️ DB 컬럼 추가 직후 로컬 빌드는 `.next/cache/fetch-cache`의 예전 응답(최대 1시간)을 재사용함 → 새 컬럼이 안 보이면 그 폴더 지우고 다시 빌드
- 글씨체 (2026-12-21, 사이트 전체): 본문·메뉴·버튼은 한글·영문 모두 **Pretendard**(`--font-body`), 큰 제목은 Oswald, 작가·작품명은 Playfair. 변수 정의는 `app/globals.css`, 제목 글씨체에 없는 한글은 자동으로 Pretendard. Inter는 제거함
- 전시 서문(`description`)에서 `# `로 시작하는 문단은 굵은 큰 제목으로 표시 (메타/JSON-LD에서는 `# ` 제거). e12 서문 첫 문단이 이 형식
- 아트페어 `bannerImage`(DB `banner_image`, 2026-12-09): 메인 화면 하이라이트에만 쓰는 가로 배너 (원본 비율, 배경색 없음). 없으면 기존 4:5 포스터 틀. f10 Karlsruhe = `public/art-fairs/art-karlsruhe-2027/banner-v2.png` (원본 오른쪽 가장자리 1px 흰 선 제거본). 어드민 폼엔 입력란 없음
- 상세 제목(h1)은 쉼표 뒤에서 자동 줄바꿈 (UNTIL NOW, / FROM HERE)
- 상세 메타 설명 = 제목·부제·기간·참여작가 요약 + 서문 앞부분 (300자 제한), JSON-LD에 performer(작가 목록)
- 상세 페이지 히어로: `heroImage` 있으면 잘림 없이 전체폭·원본비율로 표시(← Exhibitions 링크는 이미지 위 별도 줄), 없으면 풀스크린 `coverImage`
- 목록 카드: portrait 포스터는 배경색 없음(크림 배경 그대로)

### 포스터/대표 이미지 교체 규칙
- **같은 파일명으로 덮어쓰지 말 것** — next/image·브라우저 캐시 때문에 예전 이미지가 계속 보임. `poster-v2.png`처럼 새 파일명으로 넣고 DB `cover_image` + mockData 경로 둘 다 갱신, 예전 파일은 삭제

### 배포 후 라이브 확인
- 도메인은 **`https://www.foem.co.kr`** (www 없는 주소는 308 리다이렉트라 curl 확인 시 반드시 www 사용)
- DB 직접 수정은 ISR 캐시 때문에 최대 1시간 지연 → git push로 재배포하면 즉시 반영

### 개별 작품 현황 (2026.08 — Supabase 마이그레이션 이후)
- 작품 데이터의 원본(source of truth)은 **Supabase `artworks` 테이블**. `lib/mockData.ts`의 `artworks` 배열은 DB 조회 실패 시에만 쓰이는 비상 폴백.
- **2026-10-28부터 공개 페이지(홈/샵/작가/아트페어/전시 + 각 상세)는 ISR 캐시** (`revalidate = 3600`). 어드민 목록 페이지만 `force-dynamic`
  - 어드민 CRUD·시딩·결제 승인/웹훅/취소 API는 성공 시 `revalidatePublicPages()`(`lib/revalidate.ts`)로 캐시를 즉시 무효화 → 사이트에 바로 반영
  - 새로 데이터 바꾸는 API를 만들면 여기에도 `revalidatePublicPages()` 호출 추가할 것
- 작품 등록/수정/삭제 방법:
  - `/admin/artworks`에서 직접 등록/수정/삭제 → **즉시 반영** (`/api/admin/artworks*` 라우트가 캐시 무효화)
  - Claude Code 세션에서 `lib/supabaseAdmin.ts`/REST로 DB 직접 수정 → **캐시 무효화가 안 일어나 최대 1시간 뒤 반영**. 바로 보여야 하면 같은 변경을 어드민 API(`/api/admin/*`, 로그인 쿠키 필요)로 하거나 재배포(git push)
- `mockData.ts`는 더 이상 "여기에 추가하면 끝"이 아님 — DB에도 반영해야 사이트에 보임. 폴백용으로 mockData.ts도 함께 업데이트해두면 좋지만 필수는 아님.
- 작가별 개수는 위 "현재 작가 현황" 표 참고 (단, 실제 최신 개수는 DB가 우선)

### 작품 상세 URL (slug) — 2026-11-19
- `artworks.slug` 컬럼 (DB + mockData `slug` 필드). 형식: **소문자, 하이픈은 작가-작품명 사이 1개만** (`bettymoon-murmur`, `bettymoon-beyondtheframefaded`)
- 현재 Betty Moon 10개만 지정. 없는 작품은 `/shop/w29`처럼 id 그대로
- 링크는 항상 `artworkPath(work)` (`lib/artworkPath.ts`) 사용 — `/shop/${work.id}` 직접 쓰지 말 것
- 예전 id 주소(`/shop/w82`)는 slug 주소로 308 이동, 대소문자 섞여 들어와도 열림
- 어드민 폼에는 slug 입력란 없음 → 새 작품에 slug 주려면 DB에서 직접 지정

### 작품 이미지 업로드 (Supabase Storage)
- Storage 버킷 `artworks` (public) 사용. 업로드는 `/api/admin/upload`(service role, 어드민 세션 필요) → 공개 CDN URL 반환
- `/admin/artworks/new`, `/admin/artworks/[id]/edit` 폼에 드래그앤드롭 업로드 영역 있음 — 업로드하면 자동으로 `images` 배열에 URL 추가
- 기존 로컬 이미지(`public/artworks/...`)는 마이그레이션 안 함, 계속 그대로 사용 — 새로 추가하는 이미지부터 Storage 사용
- `next.config.ts`의 `images.remotePatterns`에 `*.supabase.co` 등록됨 → `next/image`가 자동으로 WebP 등 최적화 포맷으로 서빙

### 영상 현황
- Betty Moon: ✅ 영상 있음 (v7 프로필 + v1 Mother Nature Exhibition)
- Young Jae Lee: ✅ 영상 있음 (v2)
- Byeong Gwan Seo: ✅ 영상 있음 (v6)
- Jae-eun Jeong: ⏳ 준비중

### KR / EN 전환 (2026-12-21)
- 같은 주소에서 버튼으로 글만 바뀜 (기본 한글, `localStorage foem-lang`에 저장). 별도 `/en` 주소 없음 → 검색 제목·설명은 그대로 한글
- 공개 페이지에 글을 추가할 때는 `<Bi ko="" en="" />`(`components/Bi.tsx`) 사용. 문단은 `as="p"`. placeholder 같은 문자열은 `useLang()`(`lib/lang.ts`)
- 가격은 `<Price work />` ("문의" ↔ "On request", 원 ↔ ₩)
- DB에 한 언어만 있는 글의 번역은 `lib/translations.ts` (원문 전체가 키 → 어드민에서 원문을 고치면 번역이 빠지고 원문만 보임, 번역도 다시 넣을 것)
- 두 언어 글 모두 HTML에 들어감. 아직 안 한 곳: 장바구니·결제 화면, 날짜 표기, 전시 장소명
- 헤더 메뉴: 1280px 미만은 ☰ 메뉴 (전에는 태블릿 폭에서 메뉴가 넘쳤음)
### Insights 정보 글 (2026-12-28)
- `/insights`, `/insights/[slug]` — 원고는 `lib/insights.ts` 한 곳. 배열 맨 앞에 추가하면 목록·사이트맵·llms.txt·작가 페이지 링크에 자동 반영
- 구조: 첫 문단에서 질문에 바로 답 → 정보 → 끝에 "이렇게 작업하는 작가가 있습니다"로 작가·작품 연결 (사용자 지정)
- 메인 맨 아래 Insights 영역에 최신 글 6편이 직접 연결됨 → 중요한 페이지는 메인에서 한 번에 닿게 유지
- 네이버 블로그 원고와 같은 문장 금지(중복), 가격 금지, 출처는 `sources`에
- 2026-12-30 배포: 유리 글 → 캐스팅 전용 `/insights/glass-casting` (예전 `/insights/glass-casting-blowing-fusing`은 `next.config.ts`에서 308). 과정 사진은 이영재 프로필 영상 캡처, 사진 폴더 이름은 예전 그대로. 블로잉(정정훈, 영상 `Beauty up project/glass_fix2(1080p).mp4`)·퓨징은 따로 글 쓸 예정. 두 글 모두 "참고" 줄 없음(`sources: []`). 작가 버튼 = "{이름} 작가 페이지 →"
- AI 말투 금지: 긴 줄표(—)·하이픈으로 문장 잇기, "A가 아니라 B" 대구 (블로그·인스타 프롬프트에도 들어감)
- 개인정보처리방침 `/privacy` 배포됨 (푸터 링크). 회원 로그인 배포할 때 로그인 항목 추가
- 다음 후보: 한지 사진(베티문), 옻칠·자개 목태칠기(정회윤), 도자 회화(임세현), 거실에 100호(컨설팅), 해외 아트페어의 한국 갤러리(영문)

### 블로그·인스타 초안 메일 (2026-12-28 정리)
- 흐름: Vercel 크론(`vercel.json`) → Claude API가 글 작성 → Resend가 `onboarding@resend.dev`로 관리자 메일 발송
  - 블로그: `app/api/blog-draft` 매주 월 09시(KST), 4주 순환(포엠 소개 → 작가 → 작품 → 컨설팅). **2027-01-04~03-15는 `FOCUS_PLAN`에 정한 순서**
  - 홍보 우선순위(사용자 결정 2026-12-28): FOEM → 포지션스 베를린 2026 → 아트 카를스루에 2027, 작가는 이영재 → 서병관 → 베티문 → 정재은 → 임영수 → 나머지
  - 인스타: `app/api/instagram-draft` 매일 08시(KST)
- 비용: **Anthropic 콘솔 크레딧**(`ANTHROPIC_API_KEY`는 Vercel 환경변수에만 있음, `.env.local`엔 없음). Vercel 크론·Resend는 무료
- 블로그 형식(`WRITING_RULES`): 네이버 "foem" 검색 상단 글(룩인사이드 갤러리 보도자료형)을 참고 — 제목 "FOEM + 작가 이름…", ■ 정보 블록, "이름+재료+작업" 소개 줄, `[사진: …]` 자리 6곳+, 기사체 800~1,200자, 개요 표, 끝에 "네이버 태그:" 5~10개. 이모지·해시태그 20개·이웃추가 유도·가격 금지
- 작가 라인업이 바뀌면 두 프롬프트의 작가 목록도 수정. 판매 안 하는 작품(`notForSale`)은 블로그 작품 글에서 제외
- 참고할 잘되는 글을 받으면 구조를 분석해 `WRITING_RULES`에 반영 (네이버 블로그는 외부 읽기 막힘 → 스크린샷으로 받기)

### SEO·GEO (2026-12-21)
- 구조화 데이터 공용 코드: `lib/structuredData.ts` (갤러리 정보·작가 @id·이동 경로·영상). 주소·운영시간은 About 페이지와 항상 같게 유지
- `/llms.txt` (AI 검색용 요약): DB에서 자동 생성, 별도 관리 불필요
- About 하단 FAQ: 문구는 `lib/faq.ts` 한 곳 (화면·FAQ 데이터·llms.txt 공용). **작가 라인업·아트페어 참가 내역이 바뀌면 여기도 수정**
- 새 영상 추가 시 `uploadDate`(YYYY-MM-DD) 필수 — 없으면 검색용 영상 정보가 빠짐
- 가격 "문의"(0원) 작품은 `offers`를 넣지 않음 (검색엔진에 0원으로 전달되는 문제)
- 새 아트페어 도시는 `CITY_KO`에 한글 지명 추가
- **작가 소개문·주요 전시·수상 (2026-12-28)**: 베티문·서병관·이영재·정재은은 `lib/artistProfile.ts` 한 곳 (작가 페이지·/artists·JSON-LD·llms.txt 공용, 출처는 작가 CV). 전시·수상이 늘면 여기를 수정. 작품 페이지의 연작 설명도 같은 파일 `seriesNote`
- 아트페어별 검색 제목·소개문은 `lib/artFairProfile.ts` (현재 art-karlsruhe-2027, positions-berlin-2026 — 있으면 DB description 대신 표시). 부스 Hall 1 A05a는 공식 목록 기준으로 입력함. 참여작가가 확정되면 DB에 입력하고 소개문의 "확정되는 대로" 문장을 고칠 것
- 작가 페이지로 가는 링크 글자는 `artistLabelKo(slug)`("유리작가 이영재") 사용 — 메인·작가 목록·작품 상세·메인 작가 소개에 적용됨
- 제목이 같은 작품은 `lib/seo.ts`의 `SAME_TITLE`에 id를 넣어 검색 제목이 겹치지 않게 할 것
- 서병관 The Forbidden Fruit의 한글 제목은 "선악과"로 통일 (이전 "금단의 열매")
- 포엠 소개는 "한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리"로 통일 — 갤러리로 먼저 보이게 할 것
- 색인 현황(2026-12-21): 색인 1 / 미색인 140 (발견됨-미색인 125)
