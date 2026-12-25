import { textTool } from '../../js/ui.js';
import { MODES } from './logic.js';

export default (root) => textTool(root, {
  specs: [{ id: 'mode', type: 'choice', label: 'حوّل إلى', options: [['upper', 'UPPER'], ['lower', 'lower'], ['title', 'Title Case'], ['sentence', 'Sentence case'], ['camel', 'camelCase'], ['pascal', 'PascalCase'], ['snake', 'snake_case'], ['kebab', 'kebab-case']] }],
  run: (text, { mode }) => MODES[mode](text),
});
