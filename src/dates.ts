const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar date as YYYY-MM-DD. */
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Monday-based weekday index, 0 = Monday. */
export function weekday(d = new Date()) {
  return (d.getDay() + 6) % 7;
}

/** Key for the Monday that starts this week. */
export function weekKey(d = new Date()) {
  const m = new Date(d);
  m.setDate(d.getDate() - weekday(d));
  return dayKey(m);
}

export function daysBetween(a: string, b: string) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
