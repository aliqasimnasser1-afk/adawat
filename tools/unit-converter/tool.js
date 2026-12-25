import { calculator } from '../../js/ui.js';
import { GROUPS, convert, pretty } from './logic.js';

export default function mount(root) {
  const ids = Object.keys(GROUPS);
  const unitSelects = ids.map((g) => ({ id: `from-${g}`, type: 'select', label: 'من', options: Object.entries(GROUPS[g].units).map(([k, [n]]) => [k, n]), when: (v) => v.group === g }));
  calculator(root, {
    specs: [
      { id: 'group', type: 'choice', label: 'النوع', options: ids.map((g) => [g, GROUPS[g].name]) },
      { id: 'n', type: 'number', label: 'القيمة', value: '1' },
      ...unitSelects,
    ],
    compute: (v) => {
      const from = v[`from-${v.group}`];
      if (v.group !== 'temp' && v.n < 0) return { error: 'اكتب قيمة موجبة.' };
      if (v.group === 'temp' && convert(v.n, 'temp', from, 'k') < 0) return { error: 'هذه الدرجة أقل من الصفر المطلق.' };
      return { rows: Object.entries(GROUPS[v.group].units).filter(([k]) => k !== from).map(([k, [name]]) => [name, pretty(convert(v.n, v.group, from, k))]) };
    },
  });
}
