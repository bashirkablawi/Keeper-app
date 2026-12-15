import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { WeightChart } from '@/components/WeightChart';
import { Button, Card, Check, H3, Muted, Row, Screen, s } from '@/components/ui';
import { HABITS, LANDING_STEPS } from '@/data';
import { dayKey, daysBetween, weekKey } from '@/dates';
import { latestWeight, useStore } from '@/store';
import { colors } from '@/theme';

export default function Landing() {
  const { state, update } = useStore();
  const [entry, setEntry] = useState('');
  const today = dayKey();
  const wk = weekKey();
  const habits = state.habits[wk] ?? HABITS.map(() => false);
  const current = latestWeight(state);
  const base = state.bandBaseLb;
  const top = base ? Math.round(base * 1.02 * 10) / 10 : 0;
  const week = state.landingStart ? Math.floor(daysBetween(state.landingStart, today) / 7) + 1 : 0;
  const step = Math.min(Math.floor((week - 1) / 4), LANDING_STEPS.length - 1);

  const logWeight = () => {
    const lb = parseFloat(entry);
    if (!lb || lb < 80 || lb > 700) return;
    update((st) => ({ ...st, weights: [...st.weights.filter((w) => w.date !== today), { date: today, lb }] }));
    setEntry('');
  };

  const start = () => update((st) => ({ ...st, landingStart: today, bandBaseLb: latestWeight(st) }));

  return (
    <Screen title="Soft Landing" subtitle="Keep the weight off after your medication">
      <Card>
        <H3>Your 16-week plan</H3>
        <Muted>For tapering or stopping, always with your doctor’s plan.</Muted>
        <View style={{ marginTop: 10, gap: 10 }}>
          {LANDING_STEPS.map((x, i) => {
            const isDone = week > 0 && i < step;
            const isNow = week > 0 && i === step;
            return (
              <View key={x.weeks} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: isDone ? colors.deep : isNow ? colors.coral : colors.line }}>
                  <Text style={{ color: isDone || isNow ? '#fff' : colors.ink, fontWeight: '700', fontSize: 13 }}>{isDone ? '✓' : i + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: colors.ink }}>{x.weeks}</Text>
                  <Muted>{x.text}</Muted>
                </View>
              </View>
            );
          })}
        </View>
        {week === 0 ? (
          <Button label="Start my plan" onPress={start} />
        ) : (
          <Muted style={{ marginTop: 10 }}>You’re in week {week}.</Muted>
        )}
      </Card>

      <Card>
        <Row>
          <H3>Your weight band</H3>
          {base ? (
            <Text style={{ fontWeight: '700', color: current > top ? colors.coral : colors.ok }}>{current > top ? 'Above band' : 'Inside band'}</Text>
          ) : null}
        </Row>
        {base ? (
          <>
            <Muted>Your band is up to 2% above where you started the plan ({base} lb).</Muted>
            <WeightChart weights={state.weights} base={base} top={top} />
            {current > top ? (
              <View style={{ backgroundColor: colors.coralSoft, borderRadius: 14, padding: 12, marginTop: 6 }}>
                <Text style={{ color: colors.ink }}>
                  You’re a little above your band. This week: protein at every meal, 3 workouts, and an extra walk each day. If it keeps rising for 2 weeks, talk to your doctor.
                </Text>
              </View>
            ) : null}
          </>
        ) : (
          <Muted>Start your plan to set your band at today’s weight.</Muted>
        )}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
          <TextInput style={[s.input, { flex: 1 }]} value={entry} onChangeText={setEntry} placeholder="Today's weight (lb)" keyboardType="decimal-pad" placeholderTextColor={colors.mute} />
          <Button label="Log" onPress={logWeight} style={{ marginTop: 0 }} />
        </View>
      </Card>

      <Card>
        <H3>This week’s 3 habits</H3>
        {HABITS.map((h, i) => (
          <Pressable
            key={h}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: habits[i] }}
            onPress={() => update((st) => {
              const cur = st.habits[wk] ?? HABITS.map(() => false);
              return { ...st, habits: { ...st.habits, [wk]: cur.map((v, j) => (j === i ? !v : v)) } };
            })}
            style={{ flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 10 }}
          >
            <Check done={habits[i]} />
            <Text style={{ flex: 1, color: colors.ink }}>{h}</Text>
          </Pressable>
        ))}
      </Card>
      <Muted>This app never tells you to change or stop a dose. Talk to your prescriber about any change to your medication.</Muted>
    </Screen>
  );
}
