// Locale routing helpers.
// English lives at the site root (/email-lab/...), other languages under a
// prefix (/email-lab/zh/..., /email-lab/ja/...). Every page exists in every
// language, so switching language keeps the visitor on the same page.

export const locales = ['en', 'zh', 'ja'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

export const langMeta: Record<Lang, { label: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
  zh: { label: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN' },
  ja: { label: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP' },
};

const rawBase = import.meta.env.BASE_URL;
/** Site base with a trailing slash, e.g. "/email-lab/". */
export const siteBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** Base URL for a language, e.g. "/email-lab/" or "/email-lab/zh/". */
export function langBase(lang: Lang): string {
  return lang === defaultLang ? siteBase : `${siteBase}${lang}/`;
}

/** Path relative to the site base, without a leading slash.
 * The home page can arrive as "/email-lab" (no trailing slash), so treat that as the root. */
function relPath(pathname: string): string {
  if (`${pathname}/` === siteBase) return '';
  return pathname.startsWith(siteBase) ? pathname.slice(siteBase.length) : pathname.replace(/^\//, '');
}

/** Detect the language from a URL pathname. */
export function getLangFromPath(pathname: string): Lang {
  const rest = relPath(pathname);
  const first = rest.split('/')[0];
  return (locales as readonly string[]).includes(first) ? (first as Lang) : defaultLang;
}

/** Same page, other language: "/email-lab/zh/people/" -> "/email-lab/ja/people/". */
export function switchLangPath(pathname: string, target: Lang): string {
  const current = getLangFromPath(pathname);
  let rest = relPath(pathname);
  if (current !== defaultLang) rest = rest.slice(current.length).replace(/^\//, '');
  return `${langBase(target)}${rest}`;
}

/** Pick the translation for `lang`, falling back to English. */
export function pick<T>(lang: Lang, en: T, tr?: Partial<Record<Exclude<Lang, 'en'>, T>>): T {
  if (lang === 'en' || !tr) return en;
  return tr[lang] ?? en;
}

const dateLocale: Record<Lang, string> = { en: 'en-US', zh: 'zh-CN', ja: 'ja-JP' };
export function formatDate(d: Date | string, lang: Lang): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString(dateLocale[lang], { year: 'numeric', month: 'long', day: 'numeric' });
}
