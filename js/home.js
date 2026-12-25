// البحث في الصفحة الرئيسية. القائمة نفسها مكتوبة في HTML فتعمل بدون JavaScript
import { reveal } from './site.js';
import { normalize } from './format.js';

const input = document.getElementById('q');
const empty = document.getElementById('empty');
const groups = [...document.querySelectorAll('.shelf')];

function filter() {
  const words = normalize(input.value).split(' ').filter(Boolean);
  let shown = 0;
  for (const g of groups) {
    let any = false;
    for (const li of g.querySelectorAll('li')) {
      li.hidden = !words.every((w) => li.dataset.search.includes(w));
      if (!li.hidden) { any = true; shown++; }
    }
    g.hidden = !any;
  }
  empty.hidden = shown > 0;
  document.body.classList.toggle('searching', words.length > 0);
}
input.addEventListener('input', filter);
input.form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value.trim()) document.querySelector('.shelf:not([hidden]) li:not([hidden]) a')?.click();
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
});
document.querySelector('[data-search-link]').addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: 0 });
  input.focus({ preventScroll: true });
});
if (location.hash === '#q') input.focus();

// تمييز القسم الظاهر في القائمة العلوية
const links = new Map([...document.querySelectorAll('.sections a')].map((a) => [a.hash.slice(1), a]));
let current = null;
const mark = () => {
  const line = innerHeight * 0.35;
  const now = groups.filter((g) => !g.hidden && g.getBoundingClientRect().top <= line).at(-1)?.id ?? null;
  if (now === current) return;
  links.get(current)?.removeAttribute('aria-current');
  current = now;
  const a = links.get(now);
  if (!a) return;
  a.setAttribute('aria-current', 'true');
  reveal(a);
};
let waiting = false;
addEventListener('scroll', () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; mark(); });
}, { passive: true });
mark();
filter();
