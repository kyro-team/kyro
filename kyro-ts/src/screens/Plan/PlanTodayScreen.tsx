import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnimatedPressable } from "../../components/animated/AnimatedPressable";
import { DayTimeline } from "../../components/calendar/DayTimeline";
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import {
  CURRENT_TIME,
  DayEvent,
  formatPlace,
  formatRange,
  toMinutes,
  useTodayEvents,
} from "../../data/today";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

interface PlanTodayScreenProps {
  navigation: any;
}

const now = toMinutes(CURRENT_TIME);

const SHORT = 72; // half-hour events drop to two compact lines

const PlanTodayScreen: React.FC<PlanTodayScreenProps> = ({ navigation }) => {
  const events = useTodayEvents();
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <PaperBackground>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        {/* Stays above the list so events never cover the date */}
        <View style={styles.header}>
          <Text style={styles.title}>TODAY</Text>
          <Text style={styles.date}>{date}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <DayTimeline
            events={events}
            minuteHeight={2}
            gutter={46}
            labelColor={colors.textPrimary}
            now={{ time: CURRENT_TIME, color: colors.error, label: "NOW", bleed: spacing.lg }}
            renderEvent={(event, height) => {
              const past = toMinutes(event.end) <= now;
              const short = height < SHORT;
              return (
                <AnimatedPressable
                  style={[styles.card, short && styles.cardShort, event.warning && styles.flagged]}
                  onPress={() =>
                    past
                      ? navigation.navigate("Talk", { screen: "ChatModeSelect", initial: false })
                      : navigation.navigate("EventDetails", { eventId: event.id })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`${event.title}, ${formatRange(event)}, ${
                    past ? "reflect on this" : `Kyro score ${event.kyroScore}`
                  }${event.warning ? ", needs attention" : ""}`}
                >
                  <Grain radius={20} />
                  <View style={[styles.details, short && styles.detailsShort]}>
                    <View>
                      <Text style={styles.eventTitle} numberOfLines={1}>{event.title}</Text>
                      {!short && <Text style={styles.eventMeta}>{formatPlace(event.location)}</Text>}
                    </View>
                    <Text style={styles.eventTime} numberOfLines={1}>{formatRange(event)}</Text>
                    {event.warning && !short && (
                      <Text style={styles.flagText} numberOfLines={1}>! Could drain you. See why</Text>
                    )}
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.score}>
                    {past ? (
                      <>
                        <View style={styles.reflectDot} />
                        <Text style={styles.scoreLabel}>REFLECT</Text>
                      </>
                    ) : (
                      <>
                        <Text style={[styles.scoreNumber, short && styles.scoreShort, event.warning && styles.flagScore]}>
                          {event.kyroScore}
                        </Text>
                        <Text style={styles.scoreLabel}>KYRO</Text>
                      </>
                    )}
                  </View>
                </AnimatedPressable>
              );
            }}
          />
        </ScrollView>
      </SafeAreaView>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.md },
  title: { ...UI.screenTitle },
  date: { fontSize: 16, lineHeight: 22, fontFamily: FONT_FAMILIES.dmSansSemiBold, color: colors.textPrimary },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xl },
  card: { ...UI.card, flex: 1, borderRadius: 20, flexDirection: "row", paddingVertical: 12, paddingLeft: 16 },
  cardShort: { paddingVertical: 6 },
  flagged: { shadowColor: colors.error, shadowOpacity: 0.75, shadowRadius: 14, shadowOffset: { width: 0, height: 0 }, elevation: 8 },
  details: { flex: 1, justifyContent: "space-between", gap: spacing.xs },
  detailsShort: { justifyContent: "center", gap: 0 },
  eventTitle: { fontSize: 17, lineHeight: 23, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  eventMeta: { fontSize: 13, lineHeight: 18, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  eventTime: { fontSize: 15, lineHeight: 20, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  flagText: { fontSize: 13, lineHeight: 18, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.error },
  divider: { width: 2, borderRadius: 1, backgroundColor: colors.textPrimary, marginLeft: spacing.sm },
  score: { width: 72, alignItems: "center", justifyContent: "center" },
  scoreNumber: { fontSize: 30, lineHeight: 35, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  scoreShort: { fontSize: 24, lineHeight: 28 },
  flagScore: { color: colors.error },
  scoreLabel: { fontSize: 11, lineHeight: 15, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  reflectDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.textPrimary, marginBottom: 6 },
});

export default PlanTodayScreen;
