import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme';
import type { WeighIn } from '../store';

/** Last weigh-ins as a line, with the "keep it off" band shaded. */
export function WeightChart({ weights, base, top }: { weights: WeighIn[]; base: number; top: number }) {
  const [w, setW] = useState(320);
  const h = 160;
  const p = 24;
  const pts = weights.slice(-12);
  const vals = [...pts.map((x) => x.lb), base - 2, top + 1];
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const x = (i: number) => (pts.length < 2 ? w / 2 : p + (i * (w - 2 * p)) / (pts.length - 1));
  const y = (v: number) => h - p - ((v - lo) * (h - 2 * p)) / Math.max(hi - lo, 1);
  const last = pts[pts.length - 1];
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ marginTop: 8 }}>
      <Svg width={w} height={h}>
        <Rect x={p} y={y(top)} width={w - 2 * p} height={Math.max(y(base - 2) - y(top), 4)} fill={colors.ok} opacity={0.14} rx={8} />
        <SvgText x={p + 6} y={y(top) + 14} fontSize={12} fontFamily="System" fill={colors.mute}>
          {`Band up to ${top.toFixed(0)} lb`}
        </SvgText>
        {pts.length > 1 ? (
          <Polyline points={pts.map((v, i) => `${x(i)},${y(v.lb)}`).join(' ')} fill="none" stroke={colors.coral} strokeWidth={3} />
        ) : null}
        {pts.map((v, i) => (
          <Circle key={v.date + i} cx={x(i)} cy={y(v.lb)} r={4} fill={colors.coral} />
        ))}
        {last ? (
          <SvgText x={x(pts.length - 1)} y={y(last.lb) - 10} fontSize={13} fontFamily="System" fontWeight="600" textAnchor="end" fill={colors.ink}>
            {`${last.lb} lb`}
          </SvgText>
        ) : null}
      </Svg>
    </View>
  );
}
