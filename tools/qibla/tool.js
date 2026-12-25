import { h, fields, message, resultRows } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { bearing, distanceKm, compass, CITIES } from './logic.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const show = (lat, lon) => {
    if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return out.replaceChildren(message('خط العرض بين -90 و90، وخط الطول بين -180 و180.', 'error'));
    const km = distanceKm(lat, lon);
    if (km < 1) return out.replaceChildren(message('أنت بجوار الكعبة، استقبلها مباشرة.'));
    const b = bearing(lat, lon);
    const dial = h('div', { class: 'dial', role: 'img', 'aria-label': `السهم يشير إلى ${Math.round(b)} درجة من الشمال` });
    dial.innerHTML = `<svg viewBox="-60 -60 120 120"><circle r="56" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".4"/>${[0, 90, 180, 270].map((a) => `<path d="M0-56v8" transform="rotate(${a})" stroke="currentColor" stroke-width="2"/>`).join('')}<text y="-36" text-anchor="middle" font-size="10" fill="currentColor">ش</text><g transform="rotate(${b})"><path d="M0-44 9 10 0 4-9 10z" fill="#ffd02e" stroke="#101b3d" stroke-width="1.5" stroke-linejoin="round"/></g></svg>`;
    out.replaceChildren(dial, resultRows([['الزاوية من الشمال', `${fmt(b, 1)}°`, { main: true }], ['الجهة', compass(b)], ['المسافة إلى مكة', `${fmt(km, 0)} كم`]]));
  };
  const update = (v) => {
    if (v.city) return show(...CITIES[v.city]);
    if (v.lat == null || v.lon == null) return out.replaceChildren(message('اكتب الإحداثيات أو اضغط «استخدم موقعي».'));
    show(v.lat, v.lon);
  };
  const form = fields([
    { id: 'city', type: 'select', label: 'المدينة', options: [...Object.keys(CITIES).map((c) => [c, c]), ['', 'إحداثيات أخرى']] },
    { id: 'lat', type: 'number', label: 'خط العرض', when: (v) => !v.city },
    { id: 'lon', type: 'number', label: 'خط الطول', when: (v) => !v.city }], update);
  const locate = h('button', { type: 'button', class: 'btn ghost', onclick: () => {
    out.replaceChildren(message('ننتظر إذن الموقع...'));
    if (!navigator.geolocation) return out.replaceChildren(message('متصفحك لا يدعم تحديد الموقع. اختر مدينتك.', 'error'));
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      form.els.city.value = '';
      form.els.city.dispatchEvent(new Event('change'));
      form.set('lat', coords.latitude.toFixed(5));
      form.set('lon', coords.longitude.toFixed(5));
      update(form.read());
    }, () => out.replaceChildren(message('لم نحصل على الموقع. اختر مدينتك من القائمة.', 'error')), { timeout: 15000 });
  } }, 'استخدم موقعي');
  root.append(h('style', {}, '.dial { width: 200px; margin: 0 auto 12px; }'), h('div', { class: 'split' }, h('div', { class: 'work-inner' }, form.root, h('div', { class: 'actions' }, locate)), out),
    h('p', { class: 'note' }, 'الزاوية من الشمال الحقيقي مع اتجاه عقارب الساعة. بوصلة الجوال قد تنحرف قرب المعادن. موقعك لا يُرسل إلى أي مكان.'));
  update(form.read());
}
