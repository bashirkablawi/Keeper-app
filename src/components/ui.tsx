import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius } from '../theme';

export function Screen({ title, subtitle, pill, children }: { title: string; subtitle?: string; pill?: string; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[s.top, { paddingTop: insets.top + 16 }]}>
        {subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}
        <Text style={s.title}>{title}</Text>
        {pill ? (
          <View style={s.pill}>
            <Text style={s.pillText}>{pill}</Text>
          </View>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function H3({ children }: { children: ReactNode }) {
  return <Text style={s.h3}>{children}</Text>;
}

export function Muted({ children, style }: { children: ReactNode; style?: object }) {
  return <Text style={[s.muted, style]}>{children}</Text>;
}

export function Button({ label, onPress, ghost, style }: { label: string; onPress: () => void; ghost?: boolean; style?: ViewStyle }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [s.btn, ghost && s.ghost, pressed && { opacity: 0.7 }, style]}
    >
      <Text style={[s.btnText, ghost && { color: colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[s.chip, selected && s.chipOn]}
    >
      <Text style={[s.chipText, selected && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[s.row, style]}>{children}</View>;
}

export function Check({ done }: { done: boolean }) {
  return (
    <View style={[s.check, done && { backgroundColor: colors.deep }]}>
      {done ? <Text style={{ color: '#fff', fontWeight: '700' }}>✓</Text> : null}
    </View>
  );
}

export const s = StyleSheet.create({
  top: { backgroundColor: colors.deep, paddingHorizontal: 20, paddingBottom: 18 },
  sub: { color: '#ffffffcc', fontSize: 14 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 2 },
  pill: { alignSelf: 'flex-start', marginTop: 10, backgroundColor: '#ffffff24', borderRadius: radius.pill, paddingVertical: 4, paddingHorizontal: 12 },
  pillText: { color: '#fff', fontSize: 13 },
  card: { backgroundColor: colors.card, borderRadius: radius.card, padding: 16, marginBottom: 12 },
  h3: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 4 },
  muted: { color: colors.mute, fontSize: 14 },
  btn: { backgroundColor: colors.coral, borderRadius: radius.button, minHeight: 46, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  ghost: { backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.line },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  chip: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.bg, borderRadius: radius.pill, paddingVertical: 9, paddingHorizontal: 14, marginRight: 8, marginTop: 8 },
  chipOn: { backgroundColor: colors.deep, borderColor: colors.deep },
  chipText: { fontSize: 14, color: colors.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 10 },
  check: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: colors.deep, alignItems: 'center', justifyContent: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.button, padding: 12, fontSize: 16, color: colors.ink, backgroundColor: colors.bg },
  listRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
});
