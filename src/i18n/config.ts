import type { AppLocale } from "./constants";
import type { TranslationKey } from "./types";

/** Maps API / filter stat ids to label keys (for detail page wiring later). */
export const STAT_LABEL_KEYS = {
  hp: "LblStatHp",
  attack: "LblStatAttack",
  defense: "LblStatDefense",
  "special-attack": "LblStatSpAtk",
  "special-defense": "LblStatSpDef",
  speed: "LblStatSpeed",
} as const satisfies Record<string, TranslationKey>;

export const MOVE_METHOD_LABEL_KEYS = {
  "level-up": "LblMethodLevelUp",
  machine: "LblMethodMachine",
  egg: "LblMethodEgg",
  tutor: "LblMethodTutor",
} as const satisfies Record<string, TranslationKey>;

export const DAMAGE_CLASS_LABEL_KEYS = {
  physical: "LblPhysical",
  special: "LblSpecial",
  status: "LblStatus",
} as const satisfies Record<string, TranslationKey>;

/** Generation filter pill keys (for home page wiring later). */
export const GENERATION_LABEL_KEYS = [
  { limit: 151, key: "LblGenI" as const },
  { limit: 251, key: "LblGenII" as const },
  { limit: 386, key: "LblGenIII" as const },
  { limit: 493, key: "LblGenIV" as const },
  { limit: 649, key: "LblGenV" as const },
  { limit: 1025, key: "LblGenAll" as const },
] as const;

/** Sort dropdown option keys (for search bar wiring later). */
export const SORT_LABEL_KEYS = [
  { value: "id-asc", key: "LblSortNumberAsc" as const },
  { value: "id-desc", key: "LblSortNumberDesc" as const },
  { value: "name-asc", key: "LblSortNameAsc" as const },
  { value: "name-desc", key: "LblSortNameDesc" as const },
] as const;

export const LOCALE_NAMESPACES = ["translation"] as const;

export type LocaleNamespace = (typeof LOCALE_NAMESPACES)[number];

export function localeToHtmlLang(locale: AppLocale): string {
  switch (locale) {
    case "ms":
      return "ms";
    case "zh":
      return "zh-Hans";
    case "ta":
      return "ta";
    default:
      return "en";
  }
}
