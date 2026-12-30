import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { Resend } from "resend";
import { artists, artworks } from "@/lib/mockData";
import { artworkPath } from "@/lib/artworkPath";
import { ARTIST_SEO } from "@/lib/seo";
import { ART_FAIR_PROFILE } from "@/lib/artFairProfile";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "berrynko2024@gmail.com";
const CRON_SECRET = process.env.CRON_SECRET;

// 4주 사이클 주제
const TOPICS = ["foem", "artist", "artwork", "consulting"] as const;
const START_WEEK = 21; // 2026년 21번째 주부터 시작
const TOPIC_NAMES = { foem: "FOEM 소개", artist: "작가 소개", artwork: "작품 소개", consulting: "아트 컨설팅 팁", fair: "아트 카를스루에" } as const;

type Slot = { topic: keyof typeof TOPIC_NAMES; title?: string; artist?: string; work?: string; note?: string };

/**
 * 2027년 초 집중 순서 (사용자 결정 2026-12-28): FOEM·포지션스 베를린·아트 카를스루에를 먼저 알리고,
 * 작가는 이영재 → 서병관 → 베티문 → 정재은 → 임영수, 그다음 나머지. 키는 getWeekNumber() 값.
 * 여기 없는 주는 원래대로 4주 순환. 네이버 발행 계획 문서와 짝이 맞으므로 순서를 바꾸면 함께 고칠 것.
 */
const FOCUS_PLAN: Record<number, Slot> = {
  54: { topic: "foem", title: "FOEM 2027 작가 8인 — 사진·조각·회화·유리·옻칠·도자" }, // 1/4
  55: { topic: "artwork", work: "w47" }, // 1/11 이영재
  56: { topic: "fair", title: "FOEM, 2027 아트 카를스루에 참가 준비 — 서울에서 독일로", note: "2026년 9월 포지션스 베를린 참가 경험에서 카를스루에로 이어지는 흐름으로 쓴다." }, // 1/18
  57: { topic: "artwork", work: "w75" }, // 1/25 서병관
  58: { topic: "artwork", work: "w83" }, // 2/1 베티문
  59: { topic: "artwork", work: "w53" }, // 2/8 정재은
  60: { topic: "fair", title: "FOEM, 이번 주 아트 카를스루에 2027 개막 — 1홀 A05a", note: "이번 주 목요일 개막을 알리는 안내 글. 아직 열리지 않았으므로 현장 반응이나 성과는 쓰지 않는다." }, // 2/15
  61: { topic: "artwork", work: "w231" }, // 2/22 임영수
  62: { topic: "artist", artist: "junghoon-jung" }, // 3/1
  63: { topic: "artist", artist: "hoe-yoon-choung" }, // 3/8
  64: { topic: "artist", artist: "se-hyun-yim" }, // 3/15
};

function getSlot(week: number): Slot {
  return FOCUS_PLAN[week] ?? { topic: TOPICS[(week - START_WEEK + 4) % 4] };
}

// 해가 바뀌어도 이어지는 주차. 2026-12-28(월)이 53주차이고 매주 월요일에 1씩 늘어난다.
// (연초에 1로 돌아가면 주제 순번이 음수가 되어 메일 제목이 undefined로 나가고 "FOEM 소개"만 반복된다)
function getWeekNumber(): number {
  return 53 + Math.floor((Date.now() - Date.UTC(2026, 11, 28)) / (7 * 86400000));
}

const FOEM_STORY = `
FOEM 브랜드 스토리 (모든 포스팅에 맥락으로 활용):

[왜 시작했는가]
국내 작가들이 실력이 있어도 알려질 채널이 턱없이 부족하다는 문제를 직접 느꼈다.
오프라인 전시회는 공간과 시간의 한계가 명확하다 — 전시 기간이 끝나면 작품도, 작가도 사라진다.
그 한계를 넘어서기 위해 FOEM을 시작했다.

[무엇을 하는가]
FOEM(Field of Emotions, 감정의 장, 포엠)은 한국 동시대 작가를 세계에 소개하는 서울 강남의 컨템포러리 아트 갤러리다. 해외 아트페어, 온라인 플랫폼, 4K 아티스트 필름으로 작가를 알린다. (온라인 플랫폼이 아니라 갤러리로 먼저 소개할 것)
루이지애나 채널(Louisiana Channel)처럼 '살아있는 예술 아카이브'를 지향한다.
작품을 장르가 아닌 감정으로 경험하게 한다.

[궁극적인 목표]
국내 작가들의 해외 진출 발판을 만드는 것.
해외 아트페어 참가를 통해 한국 작가를 세계에 알린다. 실제 참가 이력: AQUA Art Miami 2025, 서울아트쇼 2025, ARTANKARA 2026, BANK Art Fair 2026, Affordable Art Fair Hong Kong 2026, Positions Berlin 2026에 참가했고, 2027년 2월 독일 아트 카를스루에(art KARLSRUHE)에 참가할 예정이다. 한글 표기는 항상 "아트 카를스루에", "포지션스 베를린". (이 목록에 없는 아트페어는 참가했다고 쓰지 말 것)

[2027 소속 작가 8인]
베티문(사진), 서병관(철 조각), 정재은(회화), 이영재(유리), 정정훈(블로잉 유리), 정회윤(옻칠·자개 회화), 임영수(혼합 재료 회화), 임세현(도자 회화)

[가격 안내]
사이트에는 작품 가격을 표시하지 않는다. 가격은 작품 페이지의 '구매 문의'로 안내한다. 글에 구체적인 금액을 쓰지 말 것.

[브랜드 철학]
"이곳은 단순한 갤러리가 아니라, 예술이 만들어내는 감정의 장이다."
작가와 컬렉터, 그리고 예술을 처음 접하는 사람 모두가 연결되는 공간.
`;

// 2026-12-28: 네이버에서 "foem" 검색 상단에 뜨는 룩인사이드 갤러리 글(보도자료 형식)을 참고해 규칙을 바꿈.
// 감성 블로그체·이모지·해시태그 20개·이웃추가 유도 → 정보 먼저, 기사체, 사진 위주, 짧게.
const WRITING_RULES = `
네이버 블로그 작성 규칙 (반드시 지킬 것):
1. 형식: 보도자료·기사 형식. 본문은 "~다"로 끝나는 기사체. 감성 블로그 말투, 과장, 느낌표 금지.
2. 제목: 25~40자. 반드시 "FOEM"으로 시작하고, 그 뒤에 작가 이름과 무엇에 관한 글인지 쓴다.
3. 맨 위 정보 블록: 제목 바로 아래에 "항목: 내용" 형식의 짧은 정보 4~5줄 (굵게 표시할 줄이라는 뜻으로 줄 앞에 ■ 표시).
4. 짧은 소개: 정보 블록 다음에 3~5줄. 한 줄에 하나씩, "작가 이름 + 재료 + 하는 작업"이 들어가게.
5. 사진 자리: 글 중간중간 [사진: 무엇을 찍은 사진] 형식으로 6곳 이상 표시. 소개 다음에는 사진 자리를 3곳 이상 연달아 둔다. 사진 자리 사이에는 글을 넣지 않아도 된다.
6. 기사 본문: 헤드라인 한 줄 + 부제 한 줄 + 4~5문단. 본문 전체 800~1,200자.
7. 검색어: "FOEM(포엠)", 작가 한글 이름, 재료·장르 단어를 제목, 소개, 본문, 마지막 표에 자연스럽게 반복한다.
8. 마지막: "개요" 표 (항목 | 내용 형식, 4~5줄. 작가·장르·작품·보는 곳·문의) → 한 줄 인사 → 포엠 사이트 링크 한 줄.
9. 금지: 이모지, ▶ ✅ 같은 기호 소제목, 본문 속 해시태그, "공감·댓글·이웃추가 부탁" 문구, 구체적인 가격, 사실로 확인되지 않은 수상·전시·아트페어 이력.
10. AI 말투 금지: 긴 줄표(—)나 하이픈으로 문장 잇기, "A가 아니라 B입니다" 같은 대구, "~의 표정", "~를 담아내다" 같은 꾸민 표현을 쓰지 않는다. 사람이 쓴 기사처럼 평범한 문장으로.
11. 맨 끝에 "네이버 태그:" 한 줄로 태그 5~10개를 따로 적는다 (본문에는 넣지 않음).
`;

function artistLine(slug: string, fallbackName: string) {
  const seo = ARTIST_SEO[slug];
  return seo ? `${seo.nameKo}(${seo.nameEn}), ${seo.roleKo ?? ""} — ${seo.description}` : fallbackName;
}

function buildPrompt(slot: Slot): string {
  const { topic } = slot;
  const head = `
당신은 FOEM(Field of Emotions, 포엠) 갤러리의 홍보 담당자입니다.
아래 정보를 바탕으로 네이버 블로그에 올릴 글을 한국어로 작성해주세요.

${FOEM_STORY}
${WRITING_RULES}
`;

  if (topic === "fair") {
    return `${head}
글 주제: "${slot.title}"

확인된 정보 (이 안의 사실만 쓸 것):
${ART_FAIR_PROFILE["art-karlsruhe-2027"].about.map((p) => p.ko).join("\n")}
${ART_FAIR_PROFILE["positions-berlin-2026"].about.map((p) => p.ko).join("\n")}

${slot.note ?? ""}
참여 작가는 확정 전이므로 이름을 쓰지 말고 "확정되는 대로 알린다"고만 쓴다. 짧은 소개 줄에는 작가 대신 기간·장소·부스를 한 줄씩 쓴다.
맨 위 정보 블록 예: ■ 행사 / ■ 기간 / ■ 장소 / ■ 포엠 부스.
마지막 개요 표 예: 행사 | 기간 | 장소 | 부스 | 문의.
사진 자리는 아트 카를스루에 배너, 포지션스 베를린 포엠 부스와 관람객 위주로.
링크: https://www.foem.co.kr/art-fair/art-karlsruhe-2027
`;
  }

  if (topic === "artist") {
    const activeArtists = artists.filter((a) => a.artworkCount > 0);
    const artist =
      activeArtists.find((a) => a.slug === slot.artist) ?? activeArtists[Math.floor(getWeekNumber() / 4) % activeArtists.length];
    const koName = ARTIST_SEO[artist.slug]?.nameKo ?? artist.name_ko?.split(" ")[0] ?? artist.name;
    const works = artworks.filter((w) => w.artistId === artist.id).slice(0, 6).map((w) => `${w.title}${w.year ? ` (${w.year})` : ""}${w.medium ? `, ${w.medium}` : ""}`);
    return `${head}
글 주제: FOEM 작가 소개 — ${koName}

작가 정보:
- ${artistLine(artist.slug, artist.name)}
- 작가 소개: ${artist.bio_ko}
- 대표 작품: ${works.join(" / ")}

제목 예시 형식: "FOEM 작가 ${koName}, (작업을 한 구절로)"
사진 자리는 대표 작품 사진과 작업 모습 위주로.
링크: https://www.foem.co.kr/artists/${artist.slug}
`;
  }

  if (topic === "artwork") {
    const activeWorks = artworks.filter(
      (a) => !a.isSold && !a.notForSale && a.images[0]?.startsWith("/artworks/")
    );
    const work = artworks.find((w) => w.id === slot.work) ?? activeWorks[getWeekNumber() % activeWorks.length];
    const artist = artists.find((a) => a.id === work.artistId);
    const koName = (artist && ARTIST_SEO[artist.slug]?.nameKo) ?? artist?.name_ko?.split(" ")[0] ?? work.artistName;
    return `${head}
글 주제: FOEM 작품 소개 — ${koName}의 「${work.title}」

작품 정보:
- 제목: ${work.title}${work.title_ko && work.title_ko !== work.title ? ` / ${work.title_ko}` : ""}
- 작가: ${artist ? artistLine(artist.slug, work.artistName) : work.artistName}
- 재료: ${work.medium ?? ""}
- 크기: ${work.dimensions ?? ""}
- 연도: ${work.year ?? ""}
- 작품 설명: ${work.description_ko || work.description || ""}
- 작가 작품 세계: ${artist?.bio_ko ?? ""}

제목 예시 형식: "FOEM ${koName} 「${work.title}」, (작품을 한 구절로)"
사진 자리는 작품 정면, 부분 확대, 공간에 걸린 모습 위주로.
문의 안내: 가격은 쓰지 말고 "작품 페이지의 구매 문의로 안내" + 정품 인증서·해외 배송.
링크: https://www.foem.co.kr${artworkPath(work)}
`;
  }

  if (topic === "consulting") {
    const topics = [
      "처음 원화를 살 때 알아두면 좋은 5가지",
      "공간에 어울리는 그림 고르는 법",
      "아트 컨설팅이란 — 전문가에게 그림을 추천받는 방법",
      "유리·도자·옻칠 작품, 집에서 감상하고 관리하는 법",
    ];
    // 4주에 한 번 나오는 주제라 4로 나눈 값으로 넘겨야 매번 같은 글이 나오지 않는다
    const chosenTopic = topics[Math.floor(getWeekNumber() / 4) % topics.length];
    return `${head}
글 주제: FOEM 아트 컨설팅 안내 — "${chosenTopic}"

이 주제는 정보형 안내 글이다. 기사체로 쓰되, 본문 4~5문단은 각 문단이 하나의 요점을 다룬다.
예시로 드는 작가·작품은 아래 FOEM 소속 작가 중에서만 고른다.
맨 위 정보 블록 예: ■ 주제 / ■ 대상 / ■ 핵심 요약 / ■ 문의.
사진 자리는 공간에 걸린 작품, 작품 부분 확대 위주로.
링크: https://www.foem.co.kr/consulting
`;
  }

  // foem
  const foemTopics = [
    "FOEM 2027 작가 8인 — 사진·조각·회화·유리·옻칠·도자",
    "FOEM이 해외 아트페어에 나가는 이유 — 마이애미에서 베를린, 그리고 카를스루에까지",
    "FOEM, 한국 동시대 작가를 세계에 소개하는 서울의 갤러리",
  ];
  const chosenFoemTopic = slot.title ?? foemTopics[getWeekNumber() % foemTopics.length];
  return `${head}
글 주제: "${chosenFoemTopic}"

짧은 소개 줄에는 2027 소속 작가들을 한 줄에 한 명씩 "이름 + 재료 + 작업"으로 쓴다 (주제에 맞게 4~8명).
사진 자리는 작품, 전시장, 아트페어 부스 위주로.
마지막 개요 표 예: 갤러리 | 소속 작가 | 분야 | 아트페어 | 문의.
링크: https://www.foem.co.kr
`;
}

export async function GET(request: Request) {
  // Vercel Cron 요청 검증
  const authHeader = request.headers.get("authorization");
  if (CRON_SECRET && authHeader !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const weekNumber = getWeekNumber();
  const slot = getSlot(weekNumber);
  const topicName = TOPIC_NAMES[slot.topic];

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: buildPrompt(slot),
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response type");

    const blogPost = content.text;

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ADMIN_EMAIL,
      subject: `[FOEM 블로그 초안] ${topicName} — ${new Date().toLocaleDateString("ko-KR")}`,
      html: `
        <div style="font-family: sans-serif; max-width: 700px; margin: 0 auto; padding: 24px;">
          <div style="background: #268042; color: white; padding: 16px 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0; font-size: 18px;">FOEM 주간 블로그 초안</h2>
            <p style="margin: 4px 0 0; opacity: 0.8; font-size: 14px;">${topicName} · ${new Date().toLocaleDateString("ko-KR")}</p>
          </div>
          <div style="background: #f9f9f7; padding: 24px; border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 8px 8px;">
            <p style="color: #666; font-size: 13px; margin-top: 0;">아래 내용을 복사해서 네이버 블로그에 붙여넣으세요. [사진: …] 자리에는 그 사진을 화면 폭 가득 넣고, ■ 줄은 굵게 바꿔 주세요. 맨 끝 '네이버 태그'는 태그 칸에 넣으세요.</p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 16px 0;">
            <div style="white-space: pre-wrap; line-height: 1.8; font-size: 15px; color: #1a1a1a;">${blogPost.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true, topic: topicName, week: weekNumber });
  } catch (error) {
    console.error("Blog draft error:", error);
    return NextResponse.json({ error: "Failed to generate draft" }, { status: 500 });
  }
}
