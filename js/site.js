// مشترك بين كل الصفحات: زر المظهر، وإظهار القسم الحالي في شريط الأقسام
import { t } from './i18n.js';
const root = document.documentElement;
const btn = document.getElementById('theme');
const system = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches);
const show = () => btn.setAttribute('aria-label', isDark() ? t('المظهر الفاتح') : t('المظهر الداكن'));

btn.hidden = false;
btn.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('adawat-theme', root.dataset.theme); } catch { /* التصفح الخاص قد يمنع الحفظ */ }
  show();
});
system.addEventListener('change', show);
show();

const strip = document.querySelector('.sections ul');
export function reveal(link) {
  const [s, r] = [strip.getBoundingClientRect(), link.getBoundingClientRect()];
  strip.scrollBy({ left: r.left + r.width / 2 - (s.left + s.width / 2) });
}
const here = strip.querySelector('[aria-current]');
if (here) reveal(here);
