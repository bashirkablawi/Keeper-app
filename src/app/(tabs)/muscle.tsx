import { Pressable, Text, View } from 'react-native';
import { Card, Check, H3, Muted, Row, Screen } from '@/components/ui';
import { WORKOUTS } from '@/data';
import { dayKey, weekKey } from '@/dates';
import { useStore, useWeekWorkouts } from '@/store';
import { colors } from '@/theme';

export default function Muscle() {
  const { state, update } = useStore();
  const count = useWeekWorkouts();
  const today = dayKey();
  // Alternate A and B; progress on moves resets each day.
  const which = count % WORKOUTS.length;
  const workout = WORKOUTS[which];
  const done = state.moves.date === today && state.moves.workout === which ? state.moves.done : [];

  const toggle = (i: number) =>
    update((st) => {
      const cur = st.moves.date === today && st.moves.workout === which ? st.moves.done : [];
      const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i];
      if (next.length === workout.moves.length) {
        const wk = weekKey();
        return {
          ...st,
          workouts: { ...st.workouts, [wk]: (st.workouts[wk] ?? 0) + 1 },
          workoutDays: [...st.workoutDays, today],
          moves: { date: today, workout: (which + 1) % WORKOUTS.length, done: [] },
        };
      }
      return { ...st, moves: { date: today, workout: which, done: next } };
    });

  return (
    <Screen title="Keep your muscle" subtitle="Three short workouts a week">
      <Card>
        <H3>This week</H3>
        <View style={{ flexDirection: 'row', gap: 8, marginVertical: 8 }}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: i < count ? colors.coral : colors.line }} />
          ))}
        </View>
        <Muted>{count >= 3 ? 'All 3 done this week. Your muscles thank you.' : `${count} of 3 done. Aim for 2 to 3 a week.`}</Muted>
      </Card>

      <Card>
        <Row>
          <H3>{workout.name} · at home</H3>
          <Muted>Tap each move when done</Muted>
        </Row>
        {workout.moves.map((m, i) => (
          <Pressable
            key={m.name}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: done.includes(i) }}
            onPress={() => toggle(i)}
            style={{ flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 12, borderBottomWidth: i < workout.moves.length - 1 ? 1 : 0, borderBottomColor: colors.line }}
          >
            <Check done={done.includes(i)} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600', color: colors.ink }}>{m.name} · {m.detail}</Text>
              <Muted>{m.how}</Muted>
            </View>
          </Pressable>
        ))}
      </Card>
      <Muted>New to exercise or have joint problems? Check with your doctor first, and stop if anything hurts.</Muted>
    </Screen>
  );
}
