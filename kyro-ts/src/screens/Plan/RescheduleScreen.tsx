import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { DayTimeline } from "../../components/calendar/DayTimeline";
import { PaperBackground } from "../../components/layout/PaperBackground";
import {
  CURRENT_TIME,
  DayEvent,
  formatRange,
  removeEvent,
  rescheduleEvent,
  toMinutes,
  toTime,
  useTodayEvents,
} from "../../data/today";
import { explain, forecast, suggestTime } from "../../data/energy";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

interface RescheduleScreenProps {
  navigation: any;
  route: any;
}

function dateAt(time: string) {
  const date = new Date();
  date.setHours(0, toMinutes(time), 0, 0);
  return date;
}

const timeOf = (date: Date) => toTime(date.getHours() * 60 + date.getMinutes());

type PickerType = "startDate" | "startTime" | "endDate" | "endTime" | null;

const RescheduleScreen: React.FC<RescheduleScreenProps> = ({
  navigation,
  route,
}) => {
  const events = useTodayEvents();
  // Keep the event as it was when the screen opened, so it doesn't jump after confirming
  const [event] = useState(() => events.find((e) => e.id === route.params?.eventId));
  const others = events.filter((e) => e.id !== event?.id && toMinutes(e.end) > toMinutes(CURRENT_TIME));

  // Start from the best free time, or the current one if nothing beats it
  const [suggested] = useState(() => (event ? suggestTime(event, events, CURRENT_TIME) : null));
  const [startDate, setStartDate] = useState(() => dateAt((suggested ?? event)?.start ?? CURRENT_TIME));
  const [endDate, setEndDate] = useState(() => dateAt((suggested ?? event)?.end ?? CURRENT_TIME));

  // Temporary states for picker values before "Done" is pressed
  const [tempDate, setTempDate] = useState(new Date());
  const [activePicker, setActivePicker] = useState<PickerType>(null);

  const handleBack = () => {
    navigation.goBack();
  };

  const endsBeforeStart = endDate <= startDate;

  // The chosen day drawn to scale. Other events only show if it's still today
  const isToday = startDate.toDateString() === new Date().toDateString();
  const sameDay = startDate.toDateString() === endDate.toDateString();
  const moved = event && { ...event, start: timeOf(startDate), end: timeOf(endDate) };
  const shown: Pick<DayEvent, "id" | "start" | "end" | "title">[] = isToday ? [...others] : [];
  if (moved && sameDay && !endsBeforeStart) shown.push(moved);

  // Score the time being picked, as it's being picked
  const result = moved && forecast(moved, isToday ? events : []);
  const oldScore = event?.kyroScore ?? 0;
  const newScore = result?.score ?? 0;
  const diff = newScore - oldScore;
  const unchanged = isToday && moved?.start === event?.start && moved?.end === event?.end;
  const reason = !result
    ? ""
    : !isToday
      ? "Kyro has no other events that day, so this is your usual score."
      : unchanged && !suggested
        ? "This is already your best time today."
        : explain(result);
  const isPast = startDate < (isToday ? dateAt(CURRENT_TIME) : new Date());
  const problem = endsBeforeStart
    ? "The end time needs to be after the start time."
    : !sameDay
      ? "Start and end need to be on the same day."
      : isPast && !unchanged
        ? "That time has already passed."
        : null;

  const handleConfirm = () => {
    if (!event) return navigation.goBack();
    if (isToday) {
      rescheduleEvent(event.id, { start: timeOf(startDate), end: timeOf(endDate) });
    } else {
      removeEvent(event.id); // moved off today's plan
    }
    // Replace, so Back can't reopen a form that was already submitted
    navigation.replace("ScoreUpdate", { oldScore, newScore, scoreDiff: diff });
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${displayHours}:${displayMinutes}${ampm}`;
  };

  const formatDate = (date: Date) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  const openPicker = (type: PickerType) => {
    if (type === "startDate" || type === "startTime") {
      setTempDate(startDate);
    } else if (type === "endDate" || type === "endTime") {
      setTempDate(endDate);
    }
    setActivePicker(type);
  };

  const handlePickerDone = () => {
    if (activePicker === "startDate" || activePicker === "startTime") {
      setStartDate(tempDate);
    } else if (activePicker === "endDate" || activePicker === "endTime") {
      setEndDate(tempDate);
    }
    setActivePicker(null);
  };

  const handlePickerCancel = () => {
    setActivePicker(null);
  };

  const handlePickerChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setTempDate(selectedDate);
    }
  };

  return (
    <PaperBackground>
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Back" onPress={handleBack} style={styles.backButton}>
              <Ionicons
                name="arrow-back"
                size={32}
                color={colors.textPrimary}
              />
            </TouchableOpacity>

            {/* Score Badge in Header */}
            <View style={styles.headerScoreBadge}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreNumber}>
                  {problem ? "–" : newScore}
                </Text>
                <Text style={styles.scoreLabel}>KYRO</Text>
              </View>
              {diff !== 0 && !problem && (
                <View style={[styles.scoreDiffBadge, diff < 0 && styles.scoreDiffDown]}>
                  <Text style={styles.scoreDiffText}>{diff > 0 ? `+${diff}` : `−${-diff}`}</Text>
                </View>
              )}
            </View>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Event Title */}
            <Text style={styles.eventTitle} numberOfLines={1} adjustsFontSizeToFit>
              {event?.title ?? "Reschedule"}
            </Text>

            {/* Timeline Card */}
            <View style={styles.timelineCard}>
              <DayTimeline
                events={shown}
                minuteHeight={0.85}
                gutter={42}
                labelColor={colors.textOnDark}
                renderEvent={(item, height) => {
                  const moving = item.id === event?.id;
                  return (
                    <View style={[styles.slot, height < 44 && styles.slotShort, moving && styles.slotMoving]}>
                      <Text style={styles.slotTitle} numberOfLines={1}>{item.title}</Text>
                      <Text style={styles.slotTime} numberOfLines={1}>
                        {moving && !unchanged && height >= 44 ? "New time: " : ""}{formatRange(item)}
                      </Text>
                    </View>
                  );
                }}
              />
            </View>

            {!problem && <Text style={styles.reason}>{reason}</Text>}

            {/* Reschedule To Section */}
            <Text style={styles.sectionTitle}>Reschedule to:</Text>

            {/* Start Time */}
            <View style={styles.timeRow}>
              <Text style={styles.timeLabel}>Start:</Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => openPicker("startDate")}
              >
                <Text style={styles.buttonText}>{formatDate(startDate)}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.timeButton}
                onPress={() => openPicker("startTime")}
              >
                <Text style={styles.buttonText}>{formatTime(startDate)}</Text>
              </TouchableOpacity>
            </View>

            {/* End Time */}
            <View style={styles.timeRow}>
              <Text style={styles.timeLabel}>End:</Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => openPicker("endDate")}
              >
                <Text style={styles.buttonText}>{formatDate(endDate)}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.timeButton}
                onPress={() => openPicker("endTime")}
              >
                <Text style={styles.buttonText}>{formatTime(endDate)}</Text>
              </TouchableOpacity>
            </View>

            {/* Confirm Button */}
            {problem && <Text style={styles.error}>{problem}</Text>}
            <PrimaryButton
              label="Confirm new time"
              onPress={handleConfirm}
              disabled={!!problem || unchanged}
              style={styles.confirmButton}
            />
          </ScrollView>
        </SafeAreaView>

        {/* Modal Picker with Done Button */}
        <Modal
          visible={activePicker !== null}
          transparent={true}
          animationType="slide"
        >
          <View style={styles.modalOverlay}>
            <View style={styles.pickerContainer}>
              {/* Picker Header with Cancel and Done */}
              <View style={styles.pickerHeader}>
                <TouchableOpacity onPress={handlePickerCancel}>
                  <Text style={styles.pickerCancelText}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.pickerTitle}>
                  {activePicker === "startDate" && "Start Date"}
                  {activePicker === "startTime" && "Start Time"}
                  {activePicker === "endDate" && "End Date"}
                  {activePicker === "endTime" && "End Time"}
                </Text>
                <TouchableOpacity onPress={handlePickerDone}>
                  <Text style={styles.pickerDoneText}>Done</Text>
                </TouchableOpacity>
              </View>

              {/* Date/Time Picker */}
              {activePicker && (
                <DateTimePicker
                  value={tempDate}
                  mode={activePicker.includes("Date") ? "date" : "time"}
                  display="spinner"
                  onChange={handlePickerChange}
                  textColor={colors.textPrimary}
                />
              )}
            </View>
          </View>
        </Modal>
      </View>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerScoreBadge: {
    position: "relative",
  },
  scoreCircle: {
    ...UI.card,
    width: 70,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 35,
  },
  scoreNumber: {
    fontSize: 24,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  scoreLabel: {
    fontSize: 10,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  scoreDiffBadge: {
    position: "absolute",
    top: -8,
    left: -30,
    backgroundColor: colors.primaryTeal,
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  scoreDiffDown: { backgroundColor: colors.error },
  scoreDiffText: {
    fontSize: 14,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textOnDark,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  eventTitle: {
    ...UI.screenTitle,
    marginBottom: spacing.lg,
  },
  timelineCard: {
    backgroundColor: colors.primaryTeal,
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  reason: {
    fontSize: 15,
    lineHeight: 21,
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  slot: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: colors.paperMid,
    borderRadius: 10,
    paddingHorizontal: 12,
    overflow: "hidden",
  },
  slotShort: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  slotMoving: { backgroundColor: colors.paperLight },
  slotTitle: { flexShrink: 1, fontSize: 15, lineHeight: 20, fontFamily: FONT_FAMILIES.dmSansSemiBold, color: colors.textPrimary },
  slotTime: { fontSize: 12, lineHeight: 16, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  sectionTitle: {
    ...UI.sectionTitle,
    marginBottom: spacing.md,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  timeLabel: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    width: 60,
  },
  dateButton: {
    ...UI.card,
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    borderRadius: 12,
  },
  timeButton: {
    ...UI.card,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 100,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
  },
  confirmButton: { marginTop: spacing.sm },
  error: { fontSize: 15, lineHeight: 21, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.error },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  pickerContainer: {
    backgroundColor: colors.paperLight,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
  },
  pickerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.textSecondary,
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  pickerCancelText: {
    fontSize: 16,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textSecondary,
  },
  pickerDoneText: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.primaryTeal,
  },
});

export default RescheduleScreen;
