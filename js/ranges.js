import { toNumber } from './format.js';
import { t } from './i18n.js';

/** يقرأ "1-3, 5, 8-" ويرجع { pages } بأرقام تبدأ من 1، أو { error } */
export function parseRanges(text, count) {
  const pages = [];
  for (const raw of text.replace(/\s*[-–]\s*/g, '-').split(/[,،\s]+/).filter(Boolean)) {
    const m = /^([\d٠-٩]*)(-?)([\d٠-٩]*)$/.exec(raw);
    if (!m || (!m[1] && !m[3])) return { error: t`لم نفهم «${raw}». اكتبها مثل 1-3, 5.` };
    const from = m[1] ? toNumber(m[1]) : 1;
    const to = m[2] ? (m[3] ? toNumber(m[3]) : count) : from;
    if (from < 1 || to < 1 || from > count || to > count) return { error: t`الملف فيه ${count} من الصفحات فقط، و«${raw}» خارجها.` };
    const step = from <= to ? 1 : -1;
    for (let p = from; p !== to + step; p += step) pages.push(p);
  }
  return pages.length ? { pages } : { error: t('اكتب أرقام الصفحات، مثل 1-3, 5.') };
}
