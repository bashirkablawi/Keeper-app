import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Ring } from '@/components/Ring';
import { Button, Card, Chip, H3, Muted, Row, Screen, s } from '@/components/ui';
import { DAYS, FEELINGS, FEELING_TIPS } from '@/data';
import { weekday } from '@/dates';
import { pledgeSummary } from '@/pledge';
import { useStore, useWeekWorkouts } from '@/store';
import { colors } from '@/theme';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function Today() {
  const { state, today, updateToday } = useStore();
  const p = state.profile!;
  const protein = today.food.reduce((a, f) => a + f.protein, 0);
  const left = p.proteinTarget - protein;
  const workouts = useWeekWorkouts();
  const daysToShot = (p.shotDay - weekday() + 7) % 7;
  const shotText = daysToShot === 0 ? 'shot day today' : `next shot ${DAYS[p.shotDay]}`;
  const pledge = pledgeSummary(state);
  const tips = today.feel.map((f) => FEELING_TIPS[f]).filter(Boolean);

  const toggleFeel = (f: string) =>
    updateToday((d) => {
      if (f === 'Felt fine') return { ...d, feel: d.feel.includes(f) ? [] : [f] };
      const rest = d.feel.filter((x) => x !== 'Felt fine');
      return { ...d, feel: rest.includes(f) ? rest.filter((x) => x !== f) : [...rest, f] };
    });

  return (
    <Screen title="Today" subtitle={`${greeting()}${p.name ? ', ' + p.name : ''}`} pill={`${p.med} · ${shotText}`}>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Ring value={protein} max={p.proteinTarget} />
        <View style={{ flex: 1 }}>
          <H3>Protein</H3>
          <Muted>{left <= 0 ? 'Goal hit. Nice work.' : `${left} g to go. Try one more snack.`}</Muted>
          <Button label="Add protein" onPress={() => router.navigate('/protein')} />
        </View>
      </Card>

      <Card>
        <Row>
          <H3>Water</H3>
          <Muted>{today.water} of 8 glasses</Muted>
        </Row>
        <View style={{ flexDirection: 'row', gap: 6, marginVertical: 10, flexWrap: 'wrap' }}>
          {Array.from({ length: 8 }, (_, i) => (
            <Pressable
              key={i}
              accessibilityLabel={`Set water to ${i + 1} glasses`}
              onPress={() => updateToday((d) => ({ ...d, water: d.water === i + 1 ? i : i + 1 }))}
              style={{ width: 26, height: 32, borderRadius: 6, borderWidth: 2, borderColor: colors.water, backgroundColor: i < today.water ? colors.water : 'transparent' }}
            />
          ))}
        </View>
        <Button ghost label="+ 1 glass" onPress={() => updateToday((d) => ({ ...d, water: Math.min(d.water + 1, 12) }))} />
      </Card>

      <Card>
        <H3>How’s your stomach today?</H3>
        <Muted>One tap is enough. It’s saved for your doctor visits.</Muted>
        <View style={s.wrap}>
          {FEELINGS.map((f) => <Chip key={f} label={f} selected={today.feel.includes(f)} onPress={() => toggleFeel(f)} />)}
        </View>
        {tips.map((t) => (
          <View key={t} style={{ backgroundColor: colors.coralSoft, borderRadius: 14, padding: 12, marginTop: 10 }}>
            <Text style={{ color: colors.ink }}>{t}</Text>
          </View>
        ))}
      </Card>

      <Card>
        <Row>
          <H3>Strength workout · 20 min</H3>
          <Muted>{workouts} of 3 this week</Muted>
        </Row>
        <Muted>Strength helps the weight you lose come from fat, not muscle.</Muted>
        <Button label="Start workout" onPress={() => router.navigate('/muscle')} />
      </Card>

      <Card style={{ backgroundColor: colors.deep }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>Keeper Pledge</Text>
        <Text style={{ color: '#ffffffcc', marginTop: 4 }}>
          {pledge
            ? `${pledge.points} points · ${pledge.streak}-day protein streak · day ${pledge.elapsed} of ${pledge.totalDays}`
            : 'Bet on yourself: pledge to keep it off for 4 or 8 weeks and earn points.'}
        </Text>
        <Button label={pledge ? 'See my pledge' : 'Start a pledge'} onPress={() => router.push('/pledge')} />
      </Card>

      <Pressable onPress={() => router.push('/setup')} style={{ padding: 12, alignItems: 'center' }}>
        <Text style={{ color: colors.mute }}>Edit my setup</Text>
      </Pressable>
    </Screen>
  );
}
