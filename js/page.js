// يشغّل صفحة الأداة: يحمّل ملفها ويضيف الأدوات القريبة منها
import { TOOLS } from './tools.js';
import { h, message } from './ui.js';

const slug = document.body.dataset.tool;
const work = document.getElementById('work');

try {
  const { default: mount } = await import(`../tools/${slug}/tool.js`);
  work.replaceChildren();
  mount(work);
} catch (e) {
  console.error(e);
  work.replaceChildren(message('تعذّر تحميل الأداة. حدّث الصفحة، وتأكد أن متصفحك محدّث.', 'error'));
}

const me = TOOLS.find((t) => t.slug === slug);
const shelf = TOOLS.filter((t) => t.cat === me.cat);
const at = shelf.indexOf(me);
const near = [...shelf.slice(at + 1), ...shelf.slice(0, at)].slice(0, 6); // التي بعدها في القسم ثم من أوله
if (near.length) {
  document.getElementById('near').append(
    h('h2', {}, 'أدوات من نفس القسم'),
    h('ul', {}, near.map((t) => h('li', {}, h('a', { href: `../${t.slug}/` }, t.name)))));
}
