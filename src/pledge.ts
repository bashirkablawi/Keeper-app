import { dayKey, daysBetween } from './dates';
import type { State } from './store';

/** Points for each habit. Kept small and simple so people can predict them. */
export const POINTS = {
  protein: 10, // hit the day's protein target
  water: 5, // 8 glasses
  workout: 15, // finished a full workout
  weighIn: 5, // logged a weight
  inBand: 10, // that weigh-in was inside the band
};

export const LEVELS = [
  { at: 0, name: 'Getting started' },
  { at: 100, name: 'Steady' },
  { at: 250, name: 'Strong' },
  { at: 500, name: 'Keeper' },
  { at: 900, name: 'Legend' },
];

export type PledgeDay = { date: string; points: number; protein: boolean };

export function bandTop(base: number) {
  return Math.round(base * 1.02 * 10) / 10;
}

function addDays(key: string, n: number) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

export function pledgeSummary(state: State, today = dayKey()) {
  const pl = state.pledge;
  if (!pl || !state.profile) return null;
  const totalDays = pl.weeks * 7;
  const elapsed = Math.min(daysBetween(pl.start, today) + 1, totalDays);
  const top = bandTop(pl.bandBaseLb);
  const target = state.profile.proteinTarget;

  const days: PledgeDay[] = [];
  for (let i = 0; i < elapsed; i++) {
    const k = addDays(pl.start, i);
    const d = state.days[k];
    const protein = !!d && d.food.reduce((a, f) => a + f.protein, 0) >= target;
    let pts = 0;
    if (protein) pts += POINTS.protein;
    if (d && d.water >= 8) pts += POINTS.water;
    pts += state.workoutDays.filter((w) => w === k).length * POINTS.workout;
    const w = state.weights.find((x) => x.date === k);
    if (w) pts += POINTS.weighIn + (w.lb <= top ? POINTS.inBand : 0);
    days.push({ date: k, points: pts, protein });
  }

  const points = days.reduce((a, d) => a + d.points, 0);
  // Streak of protein-goal days, counting back from today (today still counts if not hit yet).
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].protein) streak++;
    else if (i === days.length - 1) continue;
    else break;
  }
  const proteinRate = days.length ? days.filter((d) => d.protein).length / days.length : 0;
  const inPledge = state.weights.filter((w) => daysBetween(pl.start, w.date) >= 0 && daysBetween(pl.start, w.date) < totalDays);
  const lastWeight = inPledge.length ? inPledge[inPledge.length - 1].lb : null;
  const inBand = lastWeight === null ? null : lastWeight <= top;
  const level = [...LEVELS].reverse().find((l) => points >= l.at)!;
  const next = LEVELS.find((l) => l.at > points) ?? null;
  const finished = daysBetween(pl.start, today) + 1 > totalDays;
  // Kept = still inside the band and protein hit on at least 70% of days.
  const kept = finished && inBand !== false && proteinRate >= 0.7;

  return { days, points, streak, proteinRate, lastWeight, inBand, top, level, next, elapsed, totalDays, finished, kept };
}
