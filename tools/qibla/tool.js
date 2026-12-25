import { h, fields, message, resultRows } from '../../js/ui.js';
import { fmt } from '../../js/format.js';
import { bearing, distanceKm, compass, CITIES } from './logic.js';
import { t } from '../../js/i18n.js';

export default function mount(root) {
  const out = h('div', { class: 'result', 'aria-live': 'polite' });
  const show = (lat, lon) => {
    if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return out.replaceChildren(message(t('خط العرض بين -90 و90، وخط الطول بين -180 و180.'), 'error'));
    const km = distanceKm(lat, lon);
    if (km < 1) return out.replaceChildren(message(t('أنت بجوار الكعبة، استقبلها مباشرة.')));
    const b = bearing(lat, lon);
    const dial = h('div', { class: 'dial', role: 'img', 'aria-label': t`السهم يشير إلى ${Math.round(b)} درجة من الشمال` });
    dial.innerHTML = `<svg viewBox="-60 -60 120 120"><circle r="56" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".4"/>${[0, 90, 180, 270].map((a) => `<path d="M0-56v8" transform="rotate(${a})" stroke="currentColor" stroke-width="2"/>`).join('')}<text y="-36" text-anchor="middle" font-size="10" fill="currentColor">${t('ش')}</text><g transform="rotate(${b})"><path d="M0-44 9 10 0 4-9 10z" fill="#ffd02e" stroke="#101b3d" stroke-width="1.5" stroke-linejoin="round"/></g></svg>`;
    out.replaceChildren(dial, resultRows([[t('الزاوية من الشمال'), `${fmt(b, 1)}°`, { main: true }], [t('الجهة'), compass(b)], [t('المسافة إلى مكة'), t`${fmt(km, 0)} كم`]]));
  };
  const update = (v) => {
    if (v.city) return show(...CITIES[v.city]);
    if (v.lat == null || v.lon == null) return out.replaceChildren(message(t('اكتب الإحداثيات أو اضغط «استخدم موقعي».')));
    show(v.lat, v.lon);
  };
  const form = fields([
    { id: 'city', type: 'select', label: t('المدينة'), options: [...Object.keys(CITIES).map((c) => [c, t(c, c === 'المدينة' ? 'Madinah' : undefined)]), ['', t('إحداثيات أخرى')]] },
    { id: 'lat', type: 'number', label: t('خط العرض'), when: (v) => !v.city },
    { id: 'lon', type: 'number', label: t('خط الطول'), when: (v) => !v.city }], update);
  const locate = h('button', { type: 'button', class: 'btn ghost', icon: 'locate-fixed', onclick: () => {
    out.replaceChildren(message(t('ننتظر إذن الموقع...')));
    if (!navigator.geolocation) return out.replaceChildren(message(t('متصفحك لا يدعم تحديد الموقع. اختر مدينتك.'), 'error'));
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      form.els.city.value = '';
      form.els.city.dispatchEvent(new Event('change'));
      form.set('lat', coords.latitude.toFixed(5));
      form.set('lon', coords.longitude.toFixed(5));
      update(form.read());
    }, () => out.replaceChildren(message(t('لم نحصل على الموقع. اختر مدينتك من القائمة.'), 'error')), { timeout: 15000 });
  } }, t('استخدم موقعي'));
  root.append(h('style', {}, '.dial { width: 200px; margin: 0 auto 12px; }'), h('div', { class: 'split' }, h('div', { class: 'work-inner' }, form.root, h('div', { class: 'actions' }, locate)), out),
    h('p', { class: 'note' }, t('الزاوية من الشمال الحقيقي مع اتجاه عقارب الساعة. بوصلة الجوال قد تنحرف قرب المعادن. موقعك لا يُرسل إلى أي مكان.')));
  update(form.read());
}
