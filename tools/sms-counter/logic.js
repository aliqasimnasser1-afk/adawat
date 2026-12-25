const BASIC = new Set('@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà');
const DOUBLE = new Set('^{}\\[~]|€\f'); // كل رمز منها يأخذ خانتين

/** الرسالة الواحدة 160 خانة بالإنجليزية و70 بالعربية، وتقل عند التقسيم */
export function smsInfo(text) {
  const chars = [...text];
  const forced = [...new Set(chars.filter((c) => !BASIC.has(c) && !DOUBLE.has(c)))];
  const unicode = forced.length > 0;
  const length = unicode ? text.length : chars.reduce((n, c) => n + (DOUBLE.has(c) ? 2 : 1), 0);
  const [single, multi] = unicode ? [70, 67] : [160, 153];
  const parts = length === 0 ? 0 : length <= single ? 1 : Math.ceil(length / multi);
  const room = parts <= 1 ? single : parts * multi;
  return { unicode, forced, length, parts, left: room - length };
}
