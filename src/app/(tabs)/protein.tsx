import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Button, Card, H3, Muted, Screen, s } from '@/components/ui';
import { FOODS } from '@/data';
import { useStore } from '@/store';
import { colors } from '@/theme';

export default function Protein() {
  const { state, today, updateToday } = useStore();
  const [q, setQ] = useState('');
  const [customName, setCustomName] = useState('');
  const [customGrams, setCustomGrams] = useState('');
  const total = today.food.reduce((a, f) => a + f.protein, 0);
  const list = FOODS.filter((f) => f.name.toLowerCase().includes(q.trim().toLowerCase()));

  const add = (name: string, protein: number) =>
    updateToday((d) => ({ ...d, food: [...d.food, { name, protein, at: Date.now() }] }));

  const addCustom = () => {
    const g = parseInt(customGrams, 10);
    if (!customName.trim() || !g || g < 1 || g > 200) return;
    add(customName.trim(), g);
    setCustomName('');
    setCustomGrams('');
  };

  return (
    <Screen title="Add protein" subtitle={`${total} of ${state.profile!.proteinTarget} g today`}>
      <View style={{ backgroundColor: colors.coralSoft, borderRadius: 16, padding: 12, marginBottom: 12 }}>
        <Text style={{ color: colors.ink }}>
          <Text style={{ fontWeight: '700' }}>Not hungry? </Text>
          Start with something you can drink or spoon. Small portions count.
        </Text>
      </View>
      <TextInput style={[s.input, { marginBottom: 12 }]} value={q} onChangeText={setQ} placeholder="Search foods" placeholderTextColor={colors.mute} />

      <Card>
        <H3>Easy protein</H3>
        {list.map((f) => (
          <View key={f.name} style={s.listRow}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600', color: colors.ink }}>{f.name}</Text>
              <Muted>{f.serving} · {f.protein} g protein</Muted>
            </View>
            <Pressable
              accessibilityLabel={`Add ${f.name}`}
              onPress={() => add(f.name, f.protein)}
              style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.deep, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}
            >
              <Text style={{ color: '#fff', fontSize: 24, lineHeight: 26 }}>+</Text>
            </Pressable>
          </View>
        ))}
        {list.length === 0 ? <Muted style={{ marginTop: 8 }}>No match. Add it yourself below.</Muted> : null}
      </Card>

      <Card>
        <H3>Add your own</H3>
        <TextInput style={s.input} value={customName} onChangeText={setCustomName} placeholder="Food name" placeholderTextColor={colors.mute} />
        <TextInput style={[s.input, { marginTop: 8 }]} value={customGrams} onChangeText={setCustomGrams} placeholder="Protein in grams" keyboardType="number-pad" placeholderTextColor={colors.mute} />
        <Button label="Add" onPress={addCustom} />
      </Card>

      <Card>
        <H3>Eaten today</H3>
        {today.food.length === 0 ? <Muted>Nothing yet.</Muted> : null}
        {today.food.map((f, i) => (
          <View key={f.at + '-' + i} style={s.listRow}>
            <Text style={{ flex: 1, color: colors.ink }}>{f.name}</Text>
            <Text style={{ color: colors.ink }}>{f.protein} g</Text>
            <Pressable
              accessibilityLabel={`Remove ${f.name}`}
              onPress={() => updateToday((d) => ({ ...d, food: d.food.filter((_, j) => j !== i) }))}
              hitSlop={10}
            >
              <Text style={{ color: colors.mute, fontSize: 18 }}>✕</Text>
            </Pressable>
          </View>
        ))}
        {today.food.length ? (
          <View style={[s.listRow, { borderBottomWidth: 0 }]}>
            <Text style={{ flex: 1, fontWeight: '700', color: colors.ink }}>Total</Text>
            <Text style={{ fontWeight: '700', color: colors.ink }}>{total} g</Text>
          </View>
        ) : null}
      </Card>
    </Screen>
  );
}
