import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Button,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, spacing, FONT_FAMILIES } from "../../theme";
import { KyroScoreBadge } from "../../components/plan/KyroScoreBadge";
import { getBackgroundColor } from "react-native-inner-shadow";

interface PlanTodayScreenProps {
  navigation: any;
}

// Refactored events with start/end in 24h format
const EVENTS = [
  {
    id: "1",
    start: "08:45",
    end: "09:45",
    title: "Product Design Review",
    location: "Zoom",
    KyroScore: 85,
  },
  {
    id: "2",
    start: "09:00",
    end: "10:00",
    title: "Client Call",
    location: "Office",
    KyroScore: 79,
  },
  {
    id: "3",
    start: "10:00",
    end: "11:30",
    title: "Client Call",
    location: "Office",
    KyroScore: 65,
  },
  {
    id: "4",
    start: "11:30",
    end: "12:15",
    title: "Hiring Interview",
    KyroScore: 79,
  },
  {
    id: "5",
    start: "12:30",
    end: "14:00",
    title: "Coffee Chat w/ Song",
    location: "Cafe Gratitude",
    warning: true,
    KyroScore: 50,
    warningMessage:
      "Given the business of your schedule, you may not fully enjoy the time with Song. Consider going to a new location or rescheduling to another time",
  },
];

const CURRENT_TIME = "10:20";

const MINUTES_PER_BLOCK = 30;
const PIXELS_PER_BLOCK = 50;
const VERTICAL_GAP = 12;

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

const currentTimeMinutes = timeToMinutes(CURRENT_TIME);

function getCurrentTimeTop(baseStartMinutes: number) {
  return (
    (currentTimeMinutes - baseStartMinutes) *
    (PIXELS_PER_BLOCK / MINUTES_PER_BLOCK)
  );
}

function getEventHeight(start: string, end: string) {
  const duration = timeToMinutes(end) - timeToMinutes(start);
  return Math.max(
    (duration / MINUTES_PER_BLOCK) * PIXELS_PER_BLOCK,
    PIXELS_PER_BLOCK
  );
}

const PlanTodayScreen: React.FC<PlanTodayScreenProps> = ({ navigation }) => {
  const handleEventPress = (event: any) => {
    navigation.navigate("EventDetails", { event });
  };

  const baseStartMinutes = Math.min(
    ...EVENTS.map((e) => timeToMinutes(e.start))
  );

  const currentTimeTop = getCurrentTimeTop(baseStartMinutes);

  return (
    <ImageBackground
      source={require("../../../assets/paper-texture.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.title}>TODAY</Text>
          <Text style={styles.date}>December 12th ›</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.timelineContainer}>
            {EVENTS.map((event, idx) => {
              const eventStartMin = timeToMinutes(event.start);
              const height = getEventHeight(event.start, event.end);
              const top =
                (eventStartMin - baseStartMinutes) *
                  (PIXELS_PER_BLOCK / MINUTES_PER_BLOCK) +
                idx * VERTICAL_GAP;

              let left = 16;
              if (
                idx > 0 &&
                eventStartMin < timeToMinutes(EVENTS[idx - 1].end)
              ) {
                left += 32;
              }

              return (
                <TouchableOpacity
                  key={event.id}
                  style={[
                    styles.eventCard,
                    { top, left, height, zIndex: EVENTS.length - idx },
                  ]}
                  onPress={() => handleEventPress(event)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventLoc}>{event.location}</Text>
                  <Text style={styles.eventTime}>
                    {event.start} – {event.end}
                  </Text>

                  {/* Warning Button */}
                  {event.warning && (
                    <View style={styles.warningBox}>
                      <Text style={styles.warningText}>!</Text>!
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
            {/* Current time indicator */}
            <View style={[styles.currentTimeLine, { top: 100 }]}>
              <Text style={styles.currentTimeLabel}>{CURRENT_TIME}</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 120,
  },
  timelineContainer: {
    flex: 1,
    minHeight: 500,
    borderRadius: 40,
    paddingBottom: 90,
    elevation: 5,
    opacity: 0.8,
  },
  eventCard: {
    position: "absolute",
    backgroundColor: "rgba(241, 237, 216, 0.86)",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    width: "90%",
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#250F02",
  },
  eventLoc: {
    fontSize: 12,
    fontWeight: "500",
    color: "#250F02",
    marginTop: 4,
  },
  eventTime: {
    fontSize: 14,
    fontWeight: "500",
    color: "#250F02",
    marginTop: 16,
    position: "absolute",
    bottom: 16,
    left: 16,
  },
  warningText: { fontSize: 16, color: colors.paperLight, fontWeight: "700" },
  warningBox: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 30,
    height: 30,
    borderRadius: 40,
    backgroundColor: "#D32F2F",
    opacity: 0.9,
    justifyContent: "center",
    alignItems: "center",
  },
  currentTimeLine: {
    position: "absolute",
    left: -40,
    right: 0,
    height: 3,
    backgroundColor: "#D32F2F",
    zIndex: 5,
    flexDirection: "row",
    alignItems: "center",
    overflow: "visible",
    width: "130%",
    borderRadius: 1.5,
    opacity: 0.9,
  },

  currentTimeLabel: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: "700",
    color: "#D32F2F",
  },
});

export default PlanTodayScreen;
