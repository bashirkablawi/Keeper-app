import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Button, Card, Chip, H3, Muted, Row, Screen, s } from '@/components/ui';
import { DAYS, FEELINGS } from '@/data';
import { dayKey, daysBetween, weekday, weekKey } from '@/dates';
import { useStore } from '@/store';
import { colors } from '@/theme';

const SITES = ['Stomach', 'Thigh', 'Arm'];

export default function Shots() {
  const { state, update } = useStore();
  const p = state.profile!;
  const meds = Array.from(new Set([p.med, ...state.shots.map((x) => x.med)]));
  const lastSite = state.shots.length ? state.shots[state.shots.length - 1].site : '';
  const [open, setOpen] = useState(false);
  const [med, setMed] = useState(p.med);
  const [other, setOther] = useState('');
  const [site, setSite] = useState(SITES.find((x) => x !== lastSite) ?? SITES[0]);

  const today = dayKey();
  const monday = weekKey();
  const thisWeek = new Set(
    state.shots.filter((x) => daysBetween(monday, x.date) >= 0 && daysBetween(monday, x.date) < 7).map((x) => daysBetween(monday, x.date)),
  );

  const save = () => {
    const name = other.trim() || med;
    update((st) => ({ ...st, shots: [...st.shots, { date: today, med: name, site, at: Date.now() }] }));
    setOther('');
    setOpen(false);
  };

  // Side effects over the last 7 days, from the daily check-in.
  const counts = FEELINGS.map((f) => {
    let n = 0;
    for (const [k, d] of Object.entries(state.days)) {
      const ago = daysBetween(k, today);
      if (ago >= 0 && ago < 7 && d.feel.includes(f)) n++;
    }
    return [f, n] as const;
  });

  return (
    <Screen title="Shots & symptoms" pill={`${p.med} · ${DAYS[p.shotDay]}s`}>
      <Card>
        <Row>
          <H3>This week</H3>
          <Muted>Shots in coral</Muted>
        </Row>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
          {DAYS.map((d, i) => (
            <View
              key={d}
              style={{
                flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12,
                backgroundColor: thisWeek.has(i) ? colors.coral : colors.bg,
                borderWidth: i === weekday() ? 2 : 0, borderColor: colors.deep,
              }}
            >
              <Text style={{ fontSize: 12, color: thisWeek.has(i) ? '#fff' : colors.mute }}>{d.slice(0, 1)}</Text>
              <Text style={{ fontWeight: '700', color: thisWeek.has(i) ? '#fff' : colors.ink }}>{i === p.shotDay ? '•' : ' '}</Text>
            </View>
          ))}
        </View>
        <Muted style={{ marginTop: 6 }}>The dot marks your usual shot day.</Muted>
      </Card>

      <Card>
        <H3>Log a shot</H3>
        {!open ? (
          <Button label="Log today's shot" onPress={() => setOpen(true)} />
        ) : (
          <View>
            <Muted>Which medication?</Muted>
            <View style={s.wrap}>
              {meds.map((m) => <Chip key={m} label={m} selected={!other && med === m} onPress={() => { setMed(m); setOther(''); }} />)}
            </View>
            <TextInput style={[s.input, { marginTop: 10 }]} value={other} onChangeText={setOther} placeholder="Or type another (e.g. B12)" placeholderTextColor={colors.mute} />
            <Muted style={{ marginTop: 12 }}>Where?{lastSite ? ` Last time: ${lastSite.toLowerCase()}.` : ''}</Muted>
            <View style={s.wrap}>
              {SITES.map((x) => <Chip key={x} label={x} selected={site === x} onPress={() => setSite(x)} />)}
            </View>
            <Button label="Save" onPress={save} />
            <Button ghost label="Cancel" onPress={() => setOpen(false)} />
          </View>
        )}
      </Card>

      <Card>
        <H3>Side effects, last 7 days</H3>
        {counts.map(([f, n]) => (
          <View key={f} style={s.listRow}>
            <Text style={{ flex: 1, color: colors.ink }}>{f}</Text>
            <Text style={{ color: colors.ink }}>{n} {n === 1 ? 'day' : 'days'}</Text>
          </View>
        ))}
        <Muted style={{ marginTop: 8 }}>Severe stomach pain, vomiting you can’t stop, or signs of dehydration: contact your doctor or emergency services.</Muted>
      </Card>

      <Card>
        <H3>History</H3>
        {state.shots.length === 0 ? <Muted>No shots logged yet.</Muted> : null}
        {[...state.shots].reverse().slice(0, 12).map((x) => (
          <View key={x.at} style={s.listRow}>
            <Text style={{ flex: 1, color: colors.ink }}>{x.med}</Text>
            <Muted>{x.date} · {x.site.toLowerCase()}</Muted>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
