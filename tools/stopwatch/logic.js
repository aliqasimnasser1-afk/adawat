export function clock(ms) {
  const cs = Math.floor(ms / 10);
  const h = Math.floor(cs / 360000);
  const p = (n) => String(n).padStart(2, '0');
  return `${h ? `${h}:` : ''}${p(Math.floor(cs / 6000) % 60)}:${p(Math.floor(cs / 100) % 60)}.${p(cs % 100)}`;
}

/** ساعة لا تعتمد على المؤقتات، فتبقى دقيقة حتى لو نام التبويب */
export function createWatch(now) {
  let started = null;
  let saved = 0;
  let laps = [];
  const elapsed = () => saved + (started == null ? 0 : now() - started);
  return {
    get running() { return started != null; },
    get laps() { return laps; },
    elapsed,
    start() { if (started == null) started = now(); },
    pause() { saved = elapsed(); started = null; },
    lap() { const t = elapsed(); laps = [...laps, { total: t, split: t - (laps.at(-1)?.total ?? 0) }]; },
    reset() { started = null; saved = 0; laps = []; },
  };
}
