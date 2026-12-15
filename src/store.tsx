import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { dayKey, weekKey } from './dates';

export type Profile = {
  name: string;
  weightLb: number;
  med: string;
  shotDay: number; // 0 = Monday
  phase: string;
  proteinTarget: number; // grams per day
};

export type FoodEntry = { name: string; protein: number; at: number };
export type Day = { food: FoodEntry[]; water: number; feel: string[] };
export type Shot = { date: string; med: string; site: string; at: number };
export type WeighIn = { date: string; lb: number };
export type Pledge = { start: string; weeks: number; bandBaseLb: number };

export type State = {
  profile: Profile | null;
  days: Record<string, Day>;
  shots: Shot[];
  workouts: Record<string, number>; // week key -> workouts finished
  moves: { date: string; workout: number; done: number[] };
  weights: WeighIn[];
  bandBaseLb: number | null;
  landingStart: string | null; // day the Soft Landing plan began
  workoutDays: string[]; // day keys when a full workout was finished
  pledge: Pledge | null;
  habits: Record<string, boolean[]>; // week key -> habit ticks
};

const EMPTY: State = {
  profile: null,
  days: {},
  shots: [],
  workouts: {},
  moves: { date: '', workout: 0, done: [] },
  weights: [],
  bandBaseLb: null,
  landingStart: null,
  workoutDays: [],
  pledge: null,
  habits: {},
};

const KEY = 'keeper.state.v1';
const EMPTY_DAY: Day = { food: [], water: 0, feel: [] };

/** Daily protein starting point: 1.2 g per kg of body weight, rounded to 5 g. */
export function proteinTargetFor(weightLb: number) {
  return Math.round((weightLb / 2.2046) * 1.2 / 5) * 5;
}

type Store = {
  state: State;
  ready: boolean;
  today: Day;
  update: (fn: (s: State) => State) => void;
  updateToday: (fn: (d: Day) => Day) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState({ ...EMPTY, ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const key = dayKey();
  const today = state.days[key] ?? EMPTY_DAY;

  const store: Store = {
    state,
    ready,
    today,
    update: (fn) => setState((s) => fn(s)),
    updateToday: (fn) =>
      setState((s) => ({ ...s, days: { ...s.days, [key]: fn(s.days[key] ?? EMPTY_DAY) } })),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

export function useWeekWorkouts() {
  const { state } = useStore();
  return state.workouts[weekKey()] ?? 0;
}

export function latestWeight(state: State) {
  return state.weights.length ? state.weights[state.weights.length - 1].lb : state.profile?.weightLb ?? 0;
}
