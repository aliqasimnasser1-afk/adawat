const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
const stamp = (d) => d.toISOString().replace(/[-:]|\.\d+/g, '');
const day = (s) => s.slice(0, 10).replace(/-/g, '');

/** المعيار يطلب ألا يزيد السطر عن 75 بايت */
export function fold(line) {
  const out = [];
  let cur = '';
  let size = 0;
  for (const c of line) {
    const n = new TextEncoder().encode(c).length;
    if (size + n > 74) { out.push(cur); cur = ' '; size = 1; }
    cur += c;
    size += n;
  }
  return [...out, cur].join('\r\n');
}

export function toIcs({ title, start, end, allDay = false, place = '', notes = '', remind = 0, uid, now = new Date() }) {
  const next = new Date(Date.parse(`${end.slice(0, 10)}T00:00Z`) + 86400000).toISOString();
  return `${['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//adawat//AR', 'BEGIN:VEVENT', `UID:${uid}`, `DTSTAMP:${stamp(now)}`,
    ...(allDay ? [`DTSTART;VALUE=DATE:${day(start)}`, `DTEND;VALUE=DATE:${day(next)}`] : [`DTSTART:${stamp(new Date(start))}`, `DTEND:${stamp(new Date(end))}`]),
    `SUMMARY:${esc(title)}`, place && `LOCATION:${esc(place)}`, notes && `DESCRIPTION:${esc(notes)}`,
    ...(remind ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, `TRIGGER:-PT${remind}M`, 'END:VALARM'] : []),
    'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).map(fold).join('\r\n')}\r\n`;
}
