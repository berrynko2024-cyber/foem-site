@AGENTS.md

---

# FOEM 사이트 (www.foem.co.kr)

한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리. 사용자는 비개발자 → 한국어로 짧게.

- 상세 참고(예전 CLAUDE.md 전체, 페이지별 구조·기능 기록): `docs/claude-reference.md`. 해당 기능을 고칠 때 그 부분만 찾아 읽는다
- 리뉴얼 전/후: `docs/renewal-2027.md`

## 작업별 도구
- 배포 → `deploy` skill / Insights 글 → `insight-post` skill / 새 페이지 → `new-page` skill
- 공개 글을 쓰거나 크게 고친 뒤 → `content-checker` 에이전트로 검사
- 이미지·데이터 파일 규칙은 `.claude/rules/`에 있고 해당 파일을 만질 때 자동으로 읽힌다

## 꼭 지킬 것
- **스크린샷 도구(Playwright) 실행 금지**: 컴퓨터가 멈춤 (훅으로도 막혀 있음). 확인은 `npm run dev` 후 사용자에게 `http://localhost:3000`을 열어 달라고 안내
- 커밋·배포는 사용자가 말할 때만. 브랜치 `member-login`(회원 로그인)은 따로 말하기 전까지 배포 금지
- 배포는 `git push origin <브랜치>:main` (Vercel 자동). 빌드 종료코드 0일 때만. 새 작업은 `origin/main`에서 시작
- 원본 데이터는 Supabase. DB 변경은 사용자 승인 후에만
- API 키·비밀번호를 코드·채팅에 쓰지 않는다. `.env*`, `.claude/`는 커밋 금지
- 글: AI 말투 금지(긴 줄표, 하이픈 연결, "A가 아니라 B"), 가격 금지, 확인 안 된 주장 금지, 일반인 얼굴 사진은 동의 없이 쓰지 않음
- 내린 작가 4명(박의영·하린·박성은·임하정) 백업 `/Users/ko/Projects/foem-backups/2026-12-17-removed-artists/`과 사진은 삭제 금지
- 🔴 Vercel 이미지 최적화 한도 초과: 새 이미지는 `/_next/image`에서 402 → 이미지 추가 후 응답코드 확인 (근본 해결은 사용자 결정 대기)

## 디자인
- 배경 `#F6F4EB`(크림), 글씨 `#268042`(그린), 보조 `#5a9e72`, 구분선 `#d4e8da`
- Insights·전시·아트페어·Shop은 흰 바탕(`bg-white -mb-24`) + 작은 회색 "FOEM ○○" + 큰 Oswald 제목
- 글씨체: 큰 제목 Oswald, 작가·작품명 Playfair, 본문 Pretendard. Tailwind 4에서 전역 h1~h4 Playfair가 유틸리티보다 강함 → `!` 붙여야 바뀜
- 작가 페이지 이름(2027-01-02): "사진작가 베티문 │ BETTY MOON" = G마켓 산스 Bold(`--font-name`, `public/fonts/gmarket-sans-bold-v1.woff2` 한글 2,350자 부분 파일), 직함 28px·이름 40px, 영문 직함 14px 굵게. 칸 폭 584px라 베티문만 한 줄, 나머지 7명은 영문이 다음 줄(사용자 결정: 그대로 둠)
- 작가 이력의 아트페어 줄은 `lib/artistProfile.ts`에 `href`·`fair`를 넣으면 링크 + JSON-LD `performerIn`이 생김 (현재 포지션스 베를린: 베티문·서병관·이영재)
- 글은 KR/EN 전환: 공개 페이지 글은 `<Bi ko="" en="" />`, 가격은 `<Price work />`
- 헤더: 1280px 미만은 ☰ 메뉴, Instagram·YouTube·카트는 아이콘

## 작가 8명 (2027 라인업)
| ID | slug | 작가 | 비고 |
|----|------|------|------|
| a1 | betty-moon | 베티문 (사진) | |
| a6 | byeong-gwan-seo | 서병관 (철 조각) | |
| a7 | jae-eun-jeong | 정재은 (회화) | 영상 없음 |
| a8 | young-jae-lee | 이영재 (유리) | |
| a10 | junghoon-jung | 정정훈 (유리 블로잉) | 가격 비공개 |
| a11 | hoe-yoon-choung | 정회윤 (옻칠·자개) | 미판매, 샵 제외, 영상 없음 |
| a12 | young-soo-lim | 임영수 | 가격 비공개, 영상 없음 |
| a13 | se-hyun-yim | 임세현 (도자 회화) | 가격 비공개 |

- 메인·샵 목록·작가 페이지는 가격 숨김(판매 완료만 표시)
- 작가 소개·전시·수상은 `lib/artistProfile.ts`, FAQ는 `lib/faq.ts` → 라인업이 바뀌면 둘 다 + 블로그·인스타 프롬프트 작가 목록 수정

## 지금 진행 중 / 남은 일
- 회원 로그인(`member-login` 브랜치, 배포 보류): 이메일 코드 로그인 + Resend 도메인 인증 논의 예정
- 검색 등록: Google 색인 요청과 네이버 수집 요청 남은 목록은 메모에 있음. 사이트맵·RSS(`/rss.xml`) 제출 완료
- 작품 상세 페이지의 가격·장바구니 노출 여부 결정 대기
- 전시 사진 없는 것: e1 Field of Emotions, e5 Layered Light, e6 Golden Ground
- art KARLSRUHE 2027(2027-02-18~21, Hall 1 A05a) 참여작가 미정 → 확정되면 DB와 `lib/artFairProfile.ts` 문장 수정, 끝나면 status `past`
- Insights 다음 후보: 유리 블로잉(정정훈, 영상 `Beauty up project/glass_fix2(1080p).mp4`), 퓨징, 아트 카를스루에, 한지 사진(베티문), 옻칠·자개(정회윤)

## 자동화
- 블로그 초안(매주 월 09시)·인스타 초안(매일 08시): Vercel 크론 → Claude API(Anthropic 콘솔 크레딧) → Resend 메일. 프롬프트는 `app/api/blog-draft`, `app/api/instagram-draft`
- 서버 실행: `cd /Users/ko/Projects/foem-site && npm run dev`
