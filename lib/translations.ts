import { exhibitions } from "@/lib/mockData";

/**
 * DB에 한 언어만 있는 글의 번역 (2026-12-21 초안).
 * 원문 전체를 키로 쓰므로 어드민에서 원문을 고치면 번역이 자동으로 빠지고 원문만 보인다 → 그때 여기도 새로 번역할 것.
 */
const EN_TO_KO: Record<string, string> = {
  // 작품 — 작가의 말
  "Before anything is certain, there is this — light beginning to enter. Dawn is the most honest moment of any day.":
    "무엇도 분명해지기 전, 빛이 스며들기 시작한다. 새벽은 하루 중 가장 솔직한 순간이다.",
  "Dreams are shapeless. Casting them in glass is the attempt to hold what cannot be held.":
    "꿈에는 형태가 없다. 꿈을 유리로 주조하는 일은 붙잡을 수 없는 것을 붙잡으려는 시도다.",
  "Returning to yourself is not a dramatic event. It happens quietly, the way dawn replaces night — without announcement.":
    "나 자신으로 돌아가는 일은 극적인 사건이 아니다. 새벽이 밤을 대신하듯, 아무 예고 없이 조용히 일어난다.",
  "Someone set this table with care, before anyone arrived. That act of preparation — for an unseen guest — is one of the most human things I know.":
    "누군가 아무도 오기 전에 정성껏 이 식탁을 차렸다. 아직 보이지 않는 손님을 위한 그 준비는 내가 아는 가장 인간적인 일 중 하나다.",
  "A single light waited for me in the California desert. It felt like a welcome. This is what belonging looks like.":
    "캘리포니아 사막에서 불빛 하나가 나를 기다리고 있었다. 환영받는 기분이었다. 속한다는 것은 이런 모습이다.",
  "The horse on the Jeju Oreum looked at me without judgment. In that eye contact, I found something I had been looking for.":
    "제주 오름의 말은 아무런 판단 없이 나를 바라보았다. 그 눈맞춤 속에서 오래 찾던 무언가를 만났다.",
  "I waited three hours for this light. It arrived for less than a minute. That minute is this photograph.":
    "이 빛을 세 시간 기다렸다. 빛은 채 1분도 머물지 않았다. 그 1분이 이 사진이다.",
  "Glass begins as molten chaos. What emerges is a question: what does a dream look like when it solidifies?":
    "유리는 녹아내린 혼돈에서 시작한다. 거기서 하나의 질문이 떠오른다. 꿈이 굳으면 어떤 모습일까?",
  "Each piece carries the memory of fire — the heat that shaped it — now held in permanent transparency.":
    "작품마다 불의 기억, 자신을 빚어낸 열기의 기억을 품고 있다. 그 기억은 이제 영원한 투명함 속에 머문다.",
  "Nature doesn't perform for the camera. You have to become quiet enough that it forgets you're there.":
    "자연은 카메라를 위해 연기하지 않는다. 내가 거기 있다는 것을 자연이 잊을 만큼 고요해져야 한다.",
  "A specific day. Glass holds it the way only objects can — without interpretation, without forgetting.":
    "어느 특정한 하루. 유리는 사물만이 할 수 있는 방식으로 그날을 간직한다. 해석하지도, 잊지도 않고.",
  "Afternoon light changes everything it touches. Glass holds that quality — the way things glow just before they fade.":
    "오후의 빛은 닿는 모든 것을 바꾼다. 유리는 사라지기 직전에 빛나는 그 순간의 결을 품는다.",
  "The larger form holds more silence. Size changes the quality of stillness.":
    "더 큰 형태는 더 많은 침묵을 품는다. 크기는 고요의 결을 바꾼다.",
  "Hope is not optimism — it is the decision to remain open. This form embodies that decision.":
    "희망은 낙관이 아니라 열려 있기로 하는 결심이다. 이 형태는 그 결심을 담고 있다.",

  // 전시
  "A group exhibition exploring the intersection of emotion and material form across photography and painting.":
    "사진과 회화를 넘나들며 감정과 물질적 형태가 만나는 지점을 탐구하는 그룹전입니다.",
  "Harin J's debut solo exhibition at FOEM Gallery, tracing the boundary between memory and perception through layered painting.":
    "겹겹이 쌓아 올린 회화로 기억과 지각의 경계를 따라가는 하린의 첫 개인전. FOEM 갤러리에서 열렸습니다.",
  "A dialogue between traditional Korean pigment work and contemporary photography.":
    "한국 전통 채색 작업과 현대 사진이 나누는 대화.",
  "Betty Moon's solo exhibition presenting large-scale archival pigment prints that trace the boundary between the human body and the natural world.":
    "인간의 몸과 자연의 경계를 따라가는 대형 아카이벌 피그먼트 프린트를 선보인 베티문 개인전입니다.",

  // 아트페어
  "FOEM presents works by Betty Moon, Uiyeong Park, Harin J, Sung Eun Park, Young Jae Lee, Byeong Gwan Seo, and Ha Jeong Lim at Positions Berlin Art Fair 2026 — one of Europe's leading platforms for contemporary art.":
    "포엠은 유럽의 대표적인 현대미술 플랫폼 중 하나인 Positions Berlin Art Fair 2026에서 베티문, 박의영, 하린, 박성은, 이영재, 서병관, 임하정의 작품을 선보입니다.",
  "Sung Eun Park presents works at the Affordable Art Fair Hong Kong 2026. VIP Preview May 14 (1pm–9:30pm) · May 15 (12pm–8:30pm) · May 16–17 (10am–8:30pm) · May 18 (10am–7pm).":
    "박성은 작가가 Affordable Art Fair Hong Kong 2026에서 작품을 선보입니다. VIP 프리뷰 5월 14일(13:00–21:30) · 5월 15일(12:00–20:30) · 5월 16–17일(10:00–20:30) · 5월 18일(10:00–19:00).",
  "FOEM participated in ARTANKARA 2026, presenting works by Betty Moon, Uiyeong Park, and Harin J at Turkey's leading contemporary art fair.":
    "포엠은 튀르키예를 대표하는 현대미술 아트페어 ARTANKARA 2026에 참가해 베티문, 박의영, 하린의 작품을 선보였습니다.",
};

const E12_KO = exhibitions.find((e) => e.id === "e12")?.description?.trim() ?? "";
const E12_EN = `# FOEM 2026: Until Now, From Here
Grateful for a year together

FOEM, Field of Emotions. The word "field" carries several meanings: a stage where emotion unfolds, a field of vision that lets us see emotion anew, and the different fields each of us works in. FOEM is where those meanings overlap.

Photographic paper where light has settled, paint built up in layers, glass that melted and hardened, iron cold and heavy. The materials differ, yet what our artists made this year was, in the end, a single stage. Moments where light lingered, time that hardened, and places left empty became works of art.

In 2026, the works met new audiences from Seoul to Berlin. The visitors who stood for a long time before them at POSITIONS Berlin reminded us why we do this work.

Betty Moon captures quiet moments of communion with things in photographs, and Young Jae Lee uses light passing through glass to make a place where passing time can rest for a while. Ha Jeong Lim melts and layers colored glass in a fusing technique, creating works that light seeps into, while Byeong Gwan Seo's iron forbidden fruit, hollowed out by flame, speaks of desire and emptiness, and of recovery found in holding one another up. Jae Eun Jeong overlaps lines, color fields and architectural imagery to open up the "interval" between invisible memory and visible form. Works that have traveled different paths meet on the same stage.

This exhibition closes one year and opens a new beginning. "Until Now" speaks of the time we have walked together; "From Here" speaks of the time that begins again at this point. Youngbeen Kwon and Hyejin Kim, who join us in this show, offer a first look at the next chapter FOEM will open with new artists in 2027.

We thank the artists who gave their whole hearts, and the collectors and visitors who have cherished the works. Thank you, truly, for all you have done this year.

— FOEM

Artists  Betty Moon, Young Jae Lee, Ha Jeong Lim, Byeong Gwan Seo, Jae Eun Jeong, Youngbeen Kwon, Hyejin Kim`;

const KO_TO_EN: Record<string, string> = {
  "25명의 작가가 사진, 조각, 회화 세 장르를 넘나드는 그룹전. 각자의 시선이 모여 새로운 흐름을 만듭니다.":
    "A group exhibition of 25 artists moving across photography, sculpture and painting. Their individual perspectives come together to create a new current.",
  "T.I.D.E와 Abijou의 협업 전시. '-다움(美, 自, 人)'을 키워드로 획일화된 미의 기준에 의문을 던지며, 다양한 언어와 문화적 배경을 가진 작가들이 각자의 서사로 정체성과 감정을 풀어냅니다.":
    "A collaborative exhibition by T.I.D.E and Abijou. Built around the Korean idea of \"-daum\" (美 beauty, 自 self, 人 person) — the quality of being true to what one is — it questions uniform standards of beauty, as artists from different languages and cultures explore identity and emotion through their own narratives.",
  "T.I.D.E 기획 그룹전. 25개의 시선이 모여 경계를 넘어 새로운 흐름을 만드는 순간.":
    "A group exhibition organized by T.I.D.E. A moment when 25 perspectives come together, cross boundaries and create a new current.",
  "함께해서 고마웠던 한 해": "Grateful for a year together",
  // w82 Mur Mur
  "나는 모든 사물에는 저마다의 에너지가 흐른다고 믿는다.\n사진을 찍기 전, 그 에너지와 조용히 교감하는 순간을 기다린다. 공기의 결이 바뀌고 빛이 스며드는 찰나, 비로소 대상과 연결된다.\n제주 오름에서 마주한 말도 그랬다. 말없이 건네온 따뜻한 눈빛은 마치 나 자신을 마주하는 듯했다.\n수없이 셔터를 누른 끝에 남는 것은, 서로의 무드가 하나가 되는 단 한 순간.\n사진은 나와 세계가 가장 자연스럽게 교감하는 순간을 기록하는 일이다.":
    "I believe that every object has its own energy flowing through it.\nBefore taking a photograph, I wait for a moment of quiet communion with that energy. In the instant when the texture of the air shifts and light seeps in, I finally connect with my subject.\nSo it was with the horse I met on a Jeju oreum. The warm gaze it offered without a word felt like facing myself.\nAfter pressing the shutter countless times, what remains is the single moment when our moods become one.\nPhotography is the act of recording the moment when the world and I commune most naturally.",
  ...(E12_KO ? { [E12_KO]: E12_EN } : {}),
};

/** 두 언어 칸이 모두 있으면 그대로, 한쪽만 있으면 번역을 찾아 채운다 */
export function bilingual(source?: string | null, ko?: string | null): { ko?: string; en?: string } {
  const isKorean = (s: string) => /[가-힣]/.test(s);
  const s = source?.trim() || undefined;
  const k = ko?.trim() || undefined;
  if (s && isKorean(s)) return { ko: s, en: KO_TO_EN[s] };
  return { ko: k ?? (s ? EN_TO_KO[s] : undefined), en: (k ? KO_TO_EN[k] : undefined) ?? s };
}
