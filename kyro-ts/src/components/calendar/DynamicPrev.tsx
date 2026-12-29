import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { Grain } from "../layout/PaperBackground";
import { DayTimeline } from "./DayTimeline";
import { CURRENT_TIME, DayEvent, formatRange } from "../../data/today";
import { colors, FONT_FAMILIES, spacing } from "../../theme";

const GUTTER_INSET = 14;
const TWO_LINES = 48; // shorter events put the title and time on one line

interface DayPanelProps {
  events: DayEvent[];
  busy: boolean;
  onPress: () => void;
}

/** The day at a glance: teal when calm, rust when busy. Opens the full plan. */
const DayPanel: React.FC<DayPanelProps> = ({ events, busy, onPress }) => {
  return (
    <AnimatedPressable
      onPress={onPress}
      scaleValue={0.98}
      style={[styles.panel, { backgroundColor: busy ? colors.error : colors.primaryTeal }]}
      accessibilityRole="button"
      accessibilityLabel="Today's events. Open your plan"
    >
      <Grain radius={32} />
      <DayTimeline
        events={events}
        minuteHeight={1.1}
        gutter={44}
        labelColor={colors.textOnDark}
        now={{ time: CURRENT_TIME, color: colors.textOnDark, bleed: GUTTER_INSET }}
        renderEvent={(event, height) => (
          <View style={[styles.event, height < TWO_LINES && styles.eventShort]}>
            <Grain />
            <Text style={styles.title} numberOfLines={1}>{event.title}</Text>
            <Text style={styles.time} numberOfLines={1}>{formatRange(event)}</Text>
          </View>
        )}
      />
    </AnimatedPressable>
  );
};

export default DayPanel;

const styles = StyleSheet.create({
  panel: {
    borderRadius: 32,
    overflow: "hidden",
    paddingVertical: spacing.lg,
    paddingLeft: GUTTER_INSET,
  },
  event: {
    flex: 1,
    backgroundColor: colors.paperLight,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    overflow: "hidden",
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
  },
  eventShort: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm, paddingVertical: 0 },
  title: { flexShrink: 1, fontSize: 16, lineHeight: 21, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  time: { fontSize: 13, lineHeight: 18, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
});
