export function slugify(title, { sep = '-', arabic = true } = {}) {
  return title.normalize('NFKC').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640'’]/g, '')
    .normalize('NFD').replace(/[\u0300-\u036F]/g, '').normalize('NFC')
    .replace(/&/g, arabic ? ' و ' : ' and ')
    .replace(arabic ? /[^a-z0-9\u0621-\u064A\u0660-\u0669]+/g : /[^a-z0-9]+/g, sep)
    .replace(new RegExp(`^${sep}+|${sep}+$`, 'g'), '');
}
