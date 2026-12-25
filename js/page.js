// يشغّل صفحة الأداة: يحمّل ملفها ويضعها في مكانها
import './site.js';
import { message } from './ui.js';
import { t } from './i18n.js';

const slug = document.body.dataset.tool;
const work = document.getElementById('work');

try {
  const { default: mount } = await import(`../tools/${slug}/tool.js`);
  work.replaceChildren();
  mount(work);
} catch (e) {
  console.error(e);
  work.replaceChildren(message(t('تعذّر تحميل الأداة. حدّث الصفحة، وتأكد أن متصفحك محدّث.'), 'error'));
}
