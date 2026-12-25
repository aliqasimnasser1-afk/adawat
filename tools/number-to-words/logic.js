// تفقيط الأرقام مع مراعاة التذكير والتأنيث والمثنى وتمييز العدد
const ONES_M = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];
const ONES_F = ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمان', 'تسع', 'عشر'];
const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUNDREDS = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];
// المفرد، المثنى، الجمع، المفرد المنصوب
const SCALES = [null, ['ألف', 'ألفان', 'آلاف', 'ألفًا'], ['مليون', 'مليونان', 'ملايين', 'مليونًا'], ['مليار', 'ملياران', 'مليارات', 'مليارًا']];

export const CURRENCIES = {
  SAR: { name: 'ريال سعودي', digits: 2, major: ['ريال سعودي', 'ريالان سعوديان', 'ريالات سعودية', 'ريالًا سعوديًا'], minor: ['هللة', 'هللتان', 'هللات', 'هللة'], minorF: true },
  AED: { name: 'درهم إماراتي', digits: 2, major: ['درهم إماراتي', 'درهمان إماراتيان', 'دراهم إماراتية', 'درهمًا إماراتيًا'], minor: ['فلس', 'فلسان', 'فلوس', 'فلسًا'] },
  KWD: { name: 'دينار كويتي', digits: 3, major: ['دينار كويتي', 'ديناران كويتيان', 'دنانير كويتية', 'دينارًا كويتيًا'], minor: ['فلس', 'فلسان', 'فلوس', 'فلسًا'] },
  EGP: { name: 'جنيه مصري', digits: 2, major: ['جنيه مصري', 'جنيهان مصريان', 'جنيهات مصرية', 'جنيهًا مصريًا'], minor: ['قرش', 'قرشان', 'قروش', 'قرشًا'] },
  USD: { name: 'دولار أمريكي', digits: 2, major: ['دولار أمريكي', 'دولاران أمريكيان', 'دولارات أمريكية', 'دولارًا أمريكيًا'], minor: ['سنت', 'سنتان', 'سنتات', 'سنتًا'] },
};
export const MAX = 999_999_999_999;

function below1000(n, fem) {
  const ones = fem ? ONES_F : ONES_M;
  const h = Math.floor(n / 100);
  const r = n % 100;
  const parts = [];
  if (h) parts.push(HUNDREDS[h]);
  if (r > 0 && r <= 10) parts.push(ones[r]);
  else if (r === 11) parts.push(fem ? 'إحدى عشرة' : 'أحد عشر');
  else if (r === 12) parts.push(fem ? 'اثنتا عشرة' : 'اثنا عشر');
  else if (r < 20 && r > 12) parts.push(`${ones[r - 10]}${fem && r === 18 ? 'ي' : ''} ${fem ? 'عشرة' : 'عشر'}`);
  else if (r >= 20) {
    const o = r % 10;
    if (o) parts.push(o === 1 && fem ? 'إحدى' : ones[o] + (fem && o === 8 ? 'ٍ' : ''));
    parts.push(TENS[Math.floor(r / 10)]);
  }
  return parts.join(' و');
}

const nounFor = (n, [one, , few, many]) => {
  const r = n % 100;
  return r >= 3 && r <= 10 ? few : r >= 11 ? many : one;
};

/** noun يعني أن معدودًا سيأتي بعد العدد، فتحذف نون المثنى والتنوين */
function integerWords(n, fem, noun) {
  if (n === 0) return 'صفر';
  const parts = [];
  for (let i = 3; i >= 0; i--) {
    const unit = 1000 ** i;
    const g = Math.floor(n / unit) % 1000;
    if (!g) continue;
    const last = noun && n % unit === 0;
    if (i === 0) {
      let w = below1000(g, fem);
      if (noun && g % 100 === 0) w = w.replace('مئتان', 'مئتا');
      parts.push(w);
    } else if (g === 1) parts.push(SCALES[i][0]);
    else if (g === 2) parts.push(last ? SCALES[i][1].slice(0, -1) : SCALES[i][1]);
    else {
      let s = nounFor(g, SCALES[i]);
      if (last && s === SCALES[i][3]) s = SCALES[i][0];
      parts.push(`${below1000(g, false).replace(/مئتان$/, 'مئتا')} ${s}`);
    }
  }
  return parts.join(' و');
}

function counted(n, forms, fem) {
  if (n === 1) return `${forms[0]} ${fem ? 'واحدة' : 'واحد'}`;
  if (n === 2) return forms[1];
  return `${integerWords(n, fem, true)} ${nounFor(n, forms)}`;
}

export function tafqit(value, code) {
  const c = CURRENCIES[code];
  if (!c) return integerWords(Math.trunc(value), false, false);
  const base = 10 ** c.digits;
  const total = Math.round(value * base);
  const major = Math.floor(total / base);
  const minor = total % base;
  const parts = [];
  if (major || !minor) parts.push(counted(major, c.major, false));
  if (minor) parts.push(counted(minor, c.minor, c.minorF));
  return parts.join(' و');
}
