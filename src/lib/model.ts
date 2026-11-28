export type Locale = "ja" | "en";
export type Theme = "light" | "dark" | "system";
export type Format = "memory_league" | "classical";

export type Discipline =
  | "images" | "cards" | "international_names" | "names" | "numbers" | "words"
  | "names_faces" | "binary" | "hour_numbers" | "speed_numbers" | "dates"
  | "hour_cards" | "spoken_numbers" | "speed_cards";

export interface Attempt {
  id: string;
  format: Format;
  discipline: Discipline;
  recalled: number;
  durationMs: number | null;
  attemptedAt: string;
  note: string;
  scoringVersion: string;
  createdAt: string;
}

export const ML_DISCIPLINES: Discipline[] = ["images", "cards", "international_names", "names", "numbers", "words"];
export const CLASSICAL_DISCIPLINES: Discipline[] = ["names_faces", "binary", "hour_numbers", "images", "speed_numbers", "dates", "hour_cards", "words", "spoken_numbers", "speed_cards"];

export const labels: Record<Discipline, { en: string; ja: string }> = {
  images: { en: "Images", ja: "イメージ" }, cards: { en: "Cards", ja: "カード" },
  international_names: { en: "International Names", ja: "世界の顔と名前" },
  names: { en: "Names", ja: "顔と名前" }, numbers: { en: "Numbers", ja: "ランダムナンバー" },
  words: { en: "Words", ja: "単語" }, names_faces: { en: "15-minute Names & Faces", ja: "15分顔と名前" },
  binary: { en: "30-minute Binary", ja: "30分二進数" },
  hour_numbers: { en: "Hour Numbers", ja: "60分ランダムナンバー" },
  speed_numbers: { en: "5-minute Numbers", ja: "5分ランダムナンバー" },
  dates: { en: "Fictional Dates", ja: "架空の年号" },
  hour_cards: { en: "Hour Cards", ja: "60分カード" },
  spoken_numbers: { en: "Spoken Numbers", ja: "スポークンナンバー" },
  speed_cards: { en: "Speed Cards", ja: "スピードカード" }
};

const classicalLabelOverrides: Partial<Record<Discipline, { en: string; ja: string }>> = {
  images: { en: "5-minute Images", ja: "5分イメージ" },
  words: { en: "15-minute Words", ja: "15分単語" }
};

export function disciplineLabel(discipline: Discipline, locale: Locale, format?: Format): string {
  return (format === "classical" ? classicalLabelOverrides[discipline] : undefined)?.[locale] ?? labels[discipline][locale];
}
