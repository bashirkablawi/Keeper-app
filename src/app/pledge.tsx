import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { Button, Card, Chip, H3, Muted, Row, Screen, s } from '@/components/ui';
import { dayKey } from '@/dates';
import { POINTS, bandTop, pledgeSummary } from '@/pledge';
import { latestWeight, useStore } from '@/store';
import { colors } from '@/theme';
import { APP_NAME } from '@/brand';

export default function PledgeScreen() {
  const { state, update } = useStore();
  const [weeks, setWeeks] = useState(4);
  const sum = pledgeSummary(state);
  const base = latestWeight(state);

  const start = () => {
    update((st) => ({ ...st, pledge: { start: dayKey(), weeks, bandBaseLb: latestWeight(st) } }));
  };
  const stop = () => update((st) => ({ ...st, pledge: null }));

  const share = async () => {
    if (!sum) return;
    const msg = `I'm on day ${sum.elapsed} of my ${state.pledge!.weeks}-week Keeper Pledge: ${sum.points} points and a ${sum.streak}-day protein streak. Keeping it off with ${APP_NAME}!`;
    try {
      await Share.share({ message: msg });
    } catch {
      // Sharing isn't available everywhere (e.g. some web browsers); nothing to do.
    }
  };

  if (!sum) {
    return (
      <Screen title="Keeper Pledge" subtitle="Bet on yourself">
        <Card>
          <H3>Pledge to keep it off</H3>
          <Muted>
            Promise yourself to stay inside your weight band and keep your habits for a few weeks. You earn points every day, and build a protein streak.
          </Muted>
          <Text style={{ marginTop: 12, fontWeight: '600', color: colors.ink }}>How long?</Text>
          <View style={s.wrap}>
            {[4, 8].map((w) => <Chip key={w} label={`${w} weeks`} selected={weeks === w} onPress={() => setWeeks(w)} />)}
          </View>
          <Text style={{ marginTop: 12, color: colors.ink }}>
            Your band: up to <Text style={{ fontWeight: '700' }}>{bandTop(base)} lb</Text> (2% above {base} lb, your latest weight).
          </Text>
          <Button label="Start my pledge" onPress={start} />
        </Card>
        <Card>
          <H3>How points work</H3>
          {[
            ['Hit your protein goal', POINTS.protein],
            ['Finish a workout', POINTS.workout],
            ['Drink 8 glasses of water', POINTS.water],
            ['Log your weight', POINTS.weighIn],
            ['Weight inside your band', POINTS.inBand],
          ].map(([l, p]) => (
            <View key={l as string} style={s.listRow}>
              <Text style={{ flex: 1, color: colors.ink }}>{l}</Text>
              <Text style={{ fontWeight: '700', color: colors.coral }}>+{p}</Text>
            </View>
          ))}
        </Card>
        <Muted>Coming later: pledge with friends, and an optional charity pledge.</Muted>
      </Screen>
    );
  }

  const pct = Math.round((sum.elapsed / sum.totalDays) * 100);
  return (
    <Screen title="Keeper Pledge" subtitle={sum.finished ? 'Pledge complete' : `Day ${sum.elapsed} of ${sum.totalDays}`}>
      {sum.finished ? (
        <Card style={{ backgroundColor: sum.kept ? colors.deep : colors.coralSoft }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: sum.kept ? '#fff' : colors.ink }}>
            {sum.kept ? 'You kept your pledge!' : 'Pledge finished'}
          </Text>
          <Text style={{ marginTop: 6, color: sum.kept ? '#ffffffdd' : colors.ink }}>
            {sum.kept
              ? 'You stayed in your band and hit protein most days. That is exactly how weight stays off.'
              : 'Not every box got ticked, and that is okay. Start a new pledge and keep going.'}
          </Text>
        </Card>
      ) : null}

      <Card>
        <Row>
          <View>
            <Text style={{ fontSize: 40, fontWeight: '800', color: colors.ink }}>{sum.points}</Text>
            <Muted>points · level: {sum.level.name}</Muted>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 40, fontWeight: '800', color: colors.coral }}>{sum.streak}</Text>
            <Muted>day protein streak</Muted>
          </View>
        </Row>
        {sum.next ? <Muted style={{ marginTop: 8 }}>{sum.next.at - sum.points} points to {sum.next.name}</Muted> : null}
        <View style={{ height: 10, borderRadius: 5, backgroundColor: colors.line, marginTop: 12, overflow: 'hidden' }}>
          <View style={{ width: `${pct}%`, height: '100%', backgroundColor: colors.coral }} />
        </View>
        <Muted style={{ marginTop: 4 }}>{pct}% of your {state.pledge!.weeks} weeks</Muted>
      </Card>

      <Card>
        <Row>
          <H3>Your band</H3>
          {sum.inBand === null ? (
            <Muted>Log a weight</Muted>
          ) : (
            <Text style={{ fontWeight: '700', color: sum.inBand ? colors.ok : colors.coral }}>{sum.inBand ? 'Inside band' : 'Above band'}</Text>
          )}
        </Row>
        <Muted>Up to {sum.top} lb. {sum.lastWeight ? `Latest: ${sum.lastWeight} lb.` : ''}</Muted>
        <Button ghost label="Log today's weight" onPress={() => router.navigate('/landing')} />
      </Card>

      <Card>
        <H3>Last 7 days</H3>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
          {sum.days.slice(-7).map((d) => (
            <View key={d.date} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, backgroundColor: d.protein ? colors.coral : colors.bg }}>
              <Text style={{ fontWeight: '700', color: d.protein ? '#fff' : colors.ink }}>{d.points}</Text>
              <Text style={{ fontSize: 11, color: d.protein ? '#fff' : colors.mute }}>{d.date.slice(8)}</Text>
            </View>
          ))}
        </View>
        <Muted style={{ marginTop: 6 }}>Coral days hit the protein goal. Numbers are points.</Muted>
      </Card>

      <Button label="Share my progress" onPress={share} />
      <Pressable onPress={stop} style={{ padding: 16, alignItems: 'center' }}>
        <Text style={{ color: colors.mute }}>{sum.finished ? 'Start a new pledge' : 'End this pledge'}</Text>
      </Pressable>
    </Screen>
  );
}
