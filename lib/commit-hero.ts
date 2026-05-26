export type Tone = "proud" | "witty" | "balanced";

export type CardStyle = "pixel" | "fantasy" | "arcade";

export type HeroCard = {
  id: string;
  username: string;
  title: string;
  heroClass: string;
  level: number;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  weakness: string;
  language: string;
  generatedAt: string;
  expiresAt: string;
  style: CardStyle;
  tone: Tone;
  stats: {
    label: string;
    value: number;
  }[];
  summary: string;
  reason: string;
};

const classes = [
  "버그 헌터",
  "새벽 커밋 마법사",
  "풀스택 전사",
  "리팩토링 수도승",
  "문서화 음유시인",
  "배포 기사",
];

const weaknesses = [
  "문서화를 회피함",
  "새벽에만 강함",
  "사이드 프로젝트를 너무 많이 벌림",
  "커밋 메시지가 신비주의적임",
  "이슈보다 코드로 말함",
];

const languages = ["TypeScript", "Python", "Go", "Rust", "JavaScript", "Java"];

export const toneOptions: { value: Tone; label: string }[] = [
  { value: "balanced", label: "균형" },
  { value: "proud", label: "자랑" },
  { value: "witty", label: "위트" },
];

export const styleOptions: { value: CardStyle; label: string }[] = [
  { value: "pixel", label: "도트" },
  { value: "fantasy", label: "판타지" },
  { value: "arcade", label: "아케이드" },
];

export function hashName(name: string) {
  return name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

export function buildShareId(username: string, seedExtra = 0) {
  return `${username.toLowerCase()}-${(hashName(username) + seedExtra).toString(36)}`;
}

export function formatKoreanDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function buildMockCard(
  username: string,
  tone: Tone = "balanced",
  style: CardStyle = "pixel",
  seedExtra = 0,
): HeroCard {
  const seed = hashName(username) + seedExtra;
  const pick = (list: string[], offset: number) => list[(seed + offset) % list.length];
  const level = 18 + (seed % 73);
  const total = username.length + seed;
  const rarity =
    level > 82 ? "Legendary" : level > 62 ? "Epic" : level > 38 ? "Rare" : "Common";

  const toneTitle = {
    proud: "레거시 던전을 밝히는",
    witty: "커밋 로그에 전설을 남긴",
    balanced: "조용히 스탯을 쌓아온",
  }[tone];

  const styleBonus = {
    pixel: 5,
    fantasy: 8,
    arcade: 3,
  }[style];

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  return {
    id: buildShareId(username, seedExtra),
    username,
    title: `${toneTitle} ${pick(classes, 3)}`,
    heroClass: pick(classes, 1),
    level,
    rarity,
    weakness: pick(weaknesses, 2),
    language: pick(languages, 4),
    generatedAt: formatKoreanDate(now),
    expiresAt: formatKoreanDate(expiresAt),
    style,
    tone,
    stats: [
      { label: "코딩력", value: 54 + ((total + styleBonus) % 43) },
      { label: "꾸준함", value: 46 + ((total * 2) % 48) },
      { label: "협업력", value: 38 + ((total * 3) % 50) },
      { label: "탐험력", value: 42 + ((total * 5) % 49) },
      { label: "문서력", value: 31 + ((total * 7) % 46) },
      { label: "야근력", value: 40 + ((total * 11) % 53) },
    ],
    summary:
      "최근 활동을 중심으로 보면, 작은 퀘스트를 꾸준히 클리어하며 캐릭터를 성장시키는 타입입니다.",
    reason:
      "대표 언어, 활동 패턴, 커밋 시간대를 조합해 가장 그럴듯한 RPG 클래스를 배정한 mock 결과입니다.",
  };
}

export const sampleCard: HeroCard = {
  ...buildMockCard("octocat", "balanced", "pixel"),
  id: "octocat-sample",
  generatedAt: "2026. 05. 26.",
  expiresAt: "2026. 05. 27.",
};
