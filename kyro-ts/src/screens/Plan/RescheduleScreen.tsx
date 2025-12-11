import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

interface RescheduleScreenProps {
  navigation: any;
  route: any;
}

type PickerType = "startDate" | "startTime" | "endDate" | "endTime" | null;

const RescheduleScreen: React.FC<RescheduleScreenProps> = ({
  navigation,
  route,
}) => {
  const event = route.params?.event;

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(
    new Date(new Date().getTime() + 90 * 60000)
  );

  // Temporary states for picker values before "Done" is pressed
  const [tempDate, setTempDate] = useState(new Date());
  const [activePicker, setActivePicker] = useState<PickerType>(null);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleConfirm = () => {
    const oldScore = event?.kyroScore || 50;
    const newScore = oldScore + 15;

    navigation.navigate("ScoreUpdate", {
      event,
      oldScore,
      newScore,
      scoreDiff: 15,
    });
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
    return `${months[date.getMonth()]}, ${date.getDate()}`;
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
    <ImageBackground
      source={require("../../../assets/paper-texture.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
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
                  {(event?.kyroScore || 50) + 15}
                </Text>
                <Text style={styles.scoreLabel}>KYRO</Text>
              </View>
              <View style={styles.scoreDiffBadge}>
                <Text style={styles.scoreDiffText}>+15</Text>
              </View>
            </View>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Event Title */}
            <Text style={styles.eventTitle}>
              {event?.title || "Coffee Chat"}
            </Text>

            {/* Timeline Card */}
            <View style={styles.timelineCard}>
              {/* Other Events */}
              <View style={styles.otherEvent}>
                <Text style={styles.otherEventTitle}>Client Call</Text>
                <Text style={styles.otherEventTime}>[10:00am - 11:00am]</Text>
              </View>

              <View style={styles.otherEvent}>
                <Text style={styles.otherEventTitle}>Hiring Interview</Text>
                <Text style={styles.otherEventTime}>[11:00am - 12:00pm]</Text>
              </View>

              {/* Current Event - Highlighted */}
              <View style={styles.currentEventHighlight}>
                <Text style={styles.currentEventTitle}>
                  {event?.title || "Coffee Chat w/ Song"}
                </Text>
              </View>
            </View>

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
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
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
    </ImageBackground>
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
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: colors.textPrimary,
    backgroundColor: colors.primaryTeal,
    alignItems: "center",
    justifyContent: "center",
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
    top: -5,
    right: -10,
    backgroundColor: colors.primaryTeal,
    borderWidth: 2,
    borderColor: colors.textPrimary,
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  scoreDiffText: {
    fontSize: 14,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  eventTitle: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  timelineCard: {
    backgroundColor: colors.primaryTeal,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.textPrimary,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  otherEvent: {
    backgroundColor: colors.paperMid,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  otherEventTitle: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  otherEventTime: {
    fontSize: 12,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
  currentEventHighlight: {
    backgroundColor: colors.paperLight,
    borderRadius: 12,
    padding: spacing.md,
  },
  currentEventTitle: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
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
    flex: 1,
    backgroundColor: colors.paperMid,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: "center",
  },
  timeButton: {
    backgroundColor: colors.paperMid,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 100,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
  },
  confirmButton: {
    backgroundColor: colors.primaryTeal,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.paperLight,
  },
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
