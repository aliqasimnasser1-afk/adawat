import { t } from '../../js/i18n.js';
/** مكان الخطأ يختلف وصفه بين المتصفحات، فنستخرج السطر والعمود من أي صيغة معروفة */
export function errorPlace(err, text) {
  let m = /line (\d+) column (\d+)/i.exec(err.message);
  if (m) return { line: Number(m[1]), col: Number(m[2]) };
  m = /position (\d+)/i.exec(err.message);
  let pos = m ? Number(m[1]) : null;
  if (pos == null && /end of (JSON|data)|unterminated|EOF/i.test(err.message)) pos = text.length;
  if (pos == null) return null;
  const before = text.slice(0, pos).split('\n');
  return { line: before.length, col: before.at(-1).length + 1 };
}

export function formatJson(text, mode) {
  try {
    const data = JSON.parse(text);
    return { text: JSON.stringify(data, null, mode === 'min' ? undefined : mode === 'tab' ? '\t' : Number(mode)) };
  } catch (e) {
    const p = errorPlace(e, text);
    return { error: p ? t`JSON غير صحيح عند السطر ${p.line}، العمود ${p.col}. راجع الفواصل والأقواس وعلامات التنصيص قبله.` : t('JSON غير صحيح. راجع الفواصل والأقواس وعلامات التنصيص.') };
  }
}
