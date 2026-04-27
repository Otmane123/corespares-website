import { ui, defaultLang } from './ui';
import type { Lang, UiKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first in ui) return first as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}

/**
 * Path segment mapping: FR slug → EN slug.
 * Used to translate URL segments when switching languages.
 */
const frToEn: Record<string, string> = {
  'produits':              'products',
  'filtration-air':        'air-filtration',
  'filtration-huile':      'oil-filtration',
  'filtration-carburant':  'fuel-filtration',
  'filtration-cabine':     'cabin-filtration',
  'filtration-hydraulique': 'hydraulic-filtration',
  'filtres':               'filters',
};

const enToFr: Record<string, string> = Object.fromEntries(
  Object.entries(frToEn).map(([fr, en]) => [en, fr])
);

/**
 * Given the current URL and a target language, return the equivalent URL in that language.
 * French (default) has no prefix; English has /en/ prefix.
 */
export function getLocalePath(url: URL, targetLang: Lang): string {
  const pathname = url.pathname;

  // Determine current language and strip /en prefix if present
  const isEn = pathname.startsWith('/en/') || pathname === '/en';
  const stripped = isEn ? (pathname.slice(3) || '/') : pathname;

  // Translate path segments
  const segments = stripped.split('/').map((seg) => {
    if (!seg) return seg;
    if (targetLang === 'en') return frToEn[seg] ?? seg;
    return enToFr[seg] ?? seg;
  });

  const translated = segments.join('/') || '/';

  if (targetLang === 'en') {
    return translated === '/' ? '/en/' : `/en${translated}`;
  }
  return translated || '/';
}
