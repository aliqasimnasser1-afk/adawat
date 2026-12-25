// البحث في الصفحة الرئيسية. القائمة نفسها مكتوبة في HTML فتعمل بدون JavaScript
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
}
input.addEventListener('input', filter);
input.form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value.trim()) document.querySelector('.shelf:not([hidden]) li:not([hidden]) a')?.click();
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
});
filter();
