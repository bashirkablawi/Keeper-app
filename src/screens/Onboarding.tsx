import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { APP_NAME } from '../brand';
import { Button, Card, Chip, H3, Muted, Screen, s } from '../components/ui';
import { DAYS, PHASES } from '../data';
import { dayKey } from '../dates';
import { proteinTargetFor, useStore } from '../store';
import { colors } from '../theme';

const MEDS = ['Ozempic', 'Wegovy', 'Mounjaro', 'Zepbound', 'Other'];

export function Onboarding({ onDone }: { onDone?: () => void } = {}) {
  const { state, update } = useStore();
  const prev = state.profile;
  const [name, setName] = useState(prev?.name ?? '');
  const [weight, setWeight] = useState(prev ? String(prev.weightLb) : '');
  const [med, setMed] = useState(prev?.med.split(' ')[0] ?? '');
  const [dose, setDose] = useState(prev?.med.split(' ').slice(1).join(' ') ?? '');
  const [shotDay, setShotDay] = useState<number | null>(prev?.shotDay ?? null);
  const [phase, setPhase] = useState(prev?.phase ?? '');
  const [error, setError] = useState('');

  const save = () => {
    const lb = parseFloat(weight);
    if (!lb || lb < 80 || lb > 700) return setError('Enter your weight in pounds.');
    if (!med) return setError('Pick your medication.');
    if (shotDay === null) return setError('Pick your shot day.');
    if (!phase) return setError('Pick where you are right now.');
    update((st) => ({
      ...st,
      profile: {
        name: name.trim(),
        weightLb: lb,
        med: [med, dose.trim()].filter(Boolean).join(' '),
        shotDay,
        phase,
        proteinTarget: proteinTargetFor(lb),
      },
      weights: st.weights.length ? st.weights : [{ date: dayKey(), lb }],
    }));
    onDone?.();
  };

  return (
    <Screen title={`Welcome to ${APP_NAME}`} subtitle="Five quick questions">
      <Card>
        <H3>Your first name (optional)</H3>
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder="First name" placeholderTextColor={colors.mute} />
      </Card>
      <Card>
        <H3>Your weight today</H3>
        <TextInput style={s.input} value={weight} onChangeText={setWeight} placeholder="Pounds, e.g. 200" keyboardType="decimal-pad" placeholderTextColor={colors.mute} />
        <Muted style={{ marginTop: 6 }}>We use it to suggest a daily protein starting point.</Muted>
      </Card>
      <Card>
        <H3>Your medication</H3>
        <View style={s.wrap}>
          {MEDS.map((m) => <Chip key={m} label={m} selected={med === m} onPress={() => setMed(m)} />)}
        </View>
        <TextInput style={[s.input, { marginTop: 10 }]} value={dose} onChangeText={setDose} placeholder="Dose, e.g. 7.5 mg (optional)" placeholderTextColor={colors.mute} />
      </Card>
      <Card>
        <H3>Shot day</H3>
        <View style={s.wrap}>
          {DAYS.map((d, i) => <Chip key={d} label={d} selected={shotDay === i} onPress={() => setShotDay(i)} />)}
        </View>
      </Card>
      <Card>
        <H3>Where are you right now?</H3>
        <View style={s.wrap}>
          {PHASES.map((p) => <Chip key={p.id} label={p.label} selected={phase === p.id} onPress={() => setPhase(p.id)} />)}
        </View>
      </Card>
      {error ? <Text style={{ color: colors.coral, marginBottom: 8 }}>{error}</Text> : null}
      <Button label={prev ? 'Save changes' : 'Start'} onPress={save} />
      <Muted style={{ marginTop: 16 }}>
        {APP_NAME} is a wellness and habit app, not medical advice. Always talk to your prescriber before changing your dose.
      </Muted>
    </Screen>
  );
}
