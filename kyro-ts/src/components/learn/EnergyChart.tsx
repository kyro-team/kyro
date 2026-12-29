import React, { useState } from "react";
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Path, Text as SvgText } from "react-native-svg";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";
import { Grain } from "../layout/PaperBackground";

export interface EnergyPoint {
  day: string;
  value: number;
}

const HEIGHT = 190;
const PAD = { top: 26, right: 14, bottom: 26, left: 34 };
const TICKS = [0, 50, 100];

/** Daily Kyro scores for the week. Both axes are labelled; tap a day to read its value. */
export const EnergyChart: React.FC<{ data: EnergyPoint[] }> = ({ data }) => {
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(data.length - 1);

  const plotW = width - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / (data.length - 1);
  const x = (i: number) => PAD.left + i * step;
  const y = (v: number) => PAD.top + plotH * (1 - v / 100);
  const line = data.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.value)}`).join(" ");
  const point = data[selected];

  return (
    <View style={styles.card}>
      <Grain radius={24} />
      <Text style={styles.title}>My Energy</Text>
      <Text style={styles.axisTitle}>Daily Kyro score (0–100) by day</Text>

      <View style={styles.plot} onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
        {width > 0 && (
          <>
            <Svg width={width} height={HEIGHT}>
              {TICKS.map((t) => (
                <React.Fragment key={t}>
                  <Line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke={colors.textPrimary} strokeOpacity={0.18} />
                  <SvgText x={PAD.left - 8} y={y(t) + 4} fontSize={12} fontFamily={FONT_FAMILIES.dmSansMedium} fill={colors.textPrimary} textAnchor="end">
                    {t}
                  </SvgText>
                </React.Fragment>
              ))}
              <Path d={`${line} L${x(data.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`} fill={colors.primaryTeal} fillOpacity={0.16} />
              <Path d={line} stroke={colors.primaryTeal} strokeWidth={2.5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              <Circle cx={x(selected)} cy={y(point.value)} r={6} fill={colors.primaryTeal} stroke={colors.paperLight} strokeWidth={2} />
              <SvgText x={x(selected)} y={y(point.value) - 12} fontSize={14} fontFamily={FONT_FAMILIES.dmSansBold} fill={colors.textPrimary} textAnchor="middle">
                {point.value}
              </SvgText>
              {data.map((p, i) => (
                <SvgText key={p.day} x={x(i)} y={HEIGHT - 6} fontSize={12} fill={colors.textPrimary} textAnchor="middle"
                  fontFamily={i === selected ? FONT_FAMILIES.dmSansBold : FONT_FAMILIES.dmSansMedium}>
                  {p.day}
                </SvgText>
              ))}
            </Svg>
            {data.map((p, i) => (
              <Pressable
                key={p.day}
                onPress={() => setSelected(i)}
                style={[styles.hit, { left: x(i) - step / 2, width: step }]}
                accessibilityRole="button"
                accessibilityLabel={`${p.day}, Kyro score ${p.value}`}
              />
            ))}
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { ...UI.card, padding: spacing.lg, marginBottom: spacing.md },
  title: { ...UI.sectionTitle },
  axisTitle: { fontSize: 14, lineHeight: 20, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  plot: { height: HEIGHT, marginTop: spacing.sm },
  hit: { position: "absolute", top: 0, bottom: 0 },
});
