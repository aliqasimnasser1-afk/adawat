export function remaining(target, now) {
  const past = target <= now;
  let s = Math.floor(Math.abs(target - now) / 1000);
  const days = Math.floor(s / 86400); s %= 86400;
  const hours = Math.floor(s / 3600); s %= 3600;
  return { past, days, hours, minutes: Math.floor(s / 60), seconds: s % 60 };
}
export const toHash = (name, at) => `#${new URLSearchParams({ name, at })}`;
export function fromHash(hash) {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const at = p.get('at') || '';
  return { name: (p.get('name') || '').slice(0, 80), at: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at) ? at : '' };
}
