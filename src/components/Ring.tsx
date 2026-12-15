import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../theme';

export function Ring({ value, max, size = 132 }: { value: number; max: number; size?: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = Math.min(value / Math.max(max, 1), 1);
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 120 120" style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={60} cy={60} r={r} stroke={colors.line} strokeWidth={12} fill="none" />
        <Circle
          cx={60} cy={60} r={r} stroke={colors.coral} strokeWidth={12} fill="none"
          strokeLinecap="round" strokeDasharray={`${c}`} strokeDashoffset={c * (1 - pct)}
        />
      </Svg>
      <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 30, fontWeight: '700', color: colors.ink }}>{value}</Text>
        <Text style={{ fontSize: 13, color: colors.mute }}>of {max} g</Text>
      </View>
    </View>
  );
}
