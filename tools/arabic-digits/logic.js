const SETS = { latin: '0123456789', arabic: '٠١٢٣٤٥٦٧٨٩', persian: '۰۱۲۳۴۵۶۷۸۹' };
const ANY = /[0-9٠-٩۰-۹]/g;
const valueOf = (d) => { for (const s of Object.values(SETS)) { const i = s.indexOf(d); if (i >= 0) return i; } return 0; };

export function convertDigits(text, to, separators = true) {
  let s = text;
  if (separators) {
    s = to === 'latin'
      ? s.replace(/(?<=[٠-٩۰-۹])٫(?=[٠-٩۰-۹])/g, '.').replace(/(?<=[٠-٩۰-۹])٬(?=[٠-٩۰-۹])/g, ',')
      : s.replace(/(?<![\d.])(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(?![\d.]*\.?\d)/g, (_, a, b = '') => a.replace(/,/g, '٬') + b.replace('.', '٫'));
  }
  return s.replace(ANY, (d) => SETS[to][valueOf(d)]);
}
