const FUNCS = {
  sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp, round: Math.round, floor: Math.floor, ceil: Math.ceil,
};
const TRIG = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
const ARC = { asin: Math.asin, acos: Math.acos, atan: Math.atan };
const CONST = { pi: Math.PI, e: Math.E };

function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error('المضروب يقبل الأعداد الصحيحة من 0 إلى 170.');
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
const clean = (x) => (Math.abs(x) < 1e15 ? Number(x.toPrecision(14)) : x);

// جتا 90 تطلع 6e-17 بسبب تقريب π، فنعيدها إلى الصفر
function trig(name, x) {
  const v = TRIG[name](x);
  if (Math.abs(v) > 1e14) throw new Error('الظل غير معرّف عند هذه الزاوية.');
  return Math.abs(v) < 1e-14 ? 0 : clean(v);
}

/** يحسب المعادلة بدون eval. يرجع { value } أو { error } */
export function evaluate(text, { degrees = true } = {}) {
  const src = text.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/[٬,](?=\d{3})/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').toLowerCase();
  const tokens = src.match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[a-z]+|[-+*/^%!()]|\S/g) || [];
  let i = 0;
  const peek = () => tokens[i];
  const fail = (t) => { throw new Error(t == null ? 'المعادلة ناقصة.' : `لم نفهم «${t}».`); };

  const sum = () => {
    let v = product();
    while (peek() === '+' || peek() === '-') v = tokens[i++] === '+' ? v + product() : v - product();
    return v;
  };
  const product = () => {
    let v = unary();
    for (;;) {
      const t = peek();
      if (t === '*') { i++; v *= unary(); } else if (t === '/') {
        i++;
        const d = unary();
        if (d === 0) throw new Error('لا يمكن القسمة على صفر.');
        v /= d;
      } else if (t && /^[a-z(]|^\d/.test(t)) v *= power(); // ضرب ضمني مثل 2(3) أو 2pi
      else return v;
    }
  };
  const unary = () => {
    if (peek() === '-') { i++; return -unary(); }
    if (peek() === '+') { i++; return unary(); }
    return power();
  };
  const power = () => {
    const base = postfix();
    if (peek() !== '^') return base;
    i++;
    return base ** unary();
  };
  const postfix = () => {
    let v = atom();
    for (;;) {
      if (peek() === '!') { i++; v = factorial(v); } else if (peek() === '%') { i++; v /= 100; } else return v;
    }
  };
  const atom = () => {
    const t = tokens[i++];
    if (t == null) fail();
    if (/^[\d.]/.test(t)) return Number(t);
    if (t === '(') {
      const v = sum();
      if (tokens[i++] !== ')') throw new Error('فيه قوس غير مغلق.');
      return v;
    }
    if (t in CONST) return CONST[t];
    if (t in FUNCS || t in TRIG || t in ARC) {
      const x = peek() === '(' ? atom() : unary();
      if (t in TRIG) return trig(t, degrees ? (x * Math.PI) / 180 : x);
      if (t in ARC) return degrees ? (ARC[t](x) * 180) / Math.PI : ARC[t](x);
      return FUNCS[t](x);
    }
    return fail(t);
  };
  try {
    const v = sum();
    if (i < tokens.length) fail(tokens[i]);
    if (!Number.isFinite(v)) return { error: 'النتيجة غير معرّفة، مثل جذر عدد سالب.' };
    return { value: clean(v) };
  } catch (e) {
    return { error: e.message };
  }
}
