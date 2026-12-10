// ECOLOOP: ikki til (inglizcha / koreyscha) — lug'atlar va tarjima funksiyasi
import { en } from "./en";
import { ko } from "./ko";

export type Lang = "en" | "ko";
export type TKey = keyof typeof en;
type Vars = Record<string, string | number>;

const dictionaries: Record<Lang, Record<TKey, string>> = { en, ko };

export const getLang = (): Lang =>
  localStorage.getItem("lang") === "ko" ? "ko" : "en";

export const translate = (lang: Lang, key: TKey, vars?: Vars): string => {
  const text = dictionaries[lang][key] ?? en[key] ?? key;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (_match: string, name: string) =>
    String(vars[name] ?? ""),
  );
};

// React tashqarisida (sweetAlert, xabarlar) — joriy tilni localStorage'dan oladi
export const tr = (key: TKey, vars?: Vars): string =>
  translate(getLang(), key, vars);

// ECOLOOP: ma'lumot obyektida `ko` bo'lsa, koreyscha maydonlar inglizchasining ustiga yoziladi
export const localize = <T extends { ko?: Partial<T> }>(item: T): T =>
  getLang() === "ko" && item.ko ? { ...item, ...item.ko } : item;
