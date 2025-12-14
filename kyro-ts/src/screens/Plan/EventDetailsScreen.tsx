import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

interface EventDetailsScreenProps {
  navigation: any;
  route: any;
}

const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const event = route.params?.event;

  if (!event) {
    return (
      <View style={styles.container}>
        <Text>Event not found</Text>
      </View>
    );
  }

  const handleBack = () => {
    navigation.goBack();
  };

  const handleIgnore = () => {
    navigation.goBack();
  };

  const handleApply = () => {
    navigation.navigate("Reschedule", { event });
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
                size={28}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Event Card */}
            <View style={styles.eventCard}>
              {/* Title Section */}
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventSubtitle}>at {event.location}</Text>
              <Text style={styles.eventTime}>
                {event.start} – {event.end}
              </Text>
              <Text style={styles.eventTime}>{event.time}</Text>

              {/* Score Badge */}
              {event.kyroScore && (
                <View style={styles.scoreBadge}>
                  <Text style={styles.scoreNumber}>{event.kyroScore}</Text>
                  <Text style={styles.scoreLabel}>KYRO</Text>
                </View>
              )}

              {/* Warning Message */}
              {event.warningMessage && (
                <View style={styles.messageSection}>
                  <Text style={styles.messageText}>{event.warningMessage}</Text>
                </View>
              )}

              {event.warning && (
                <View style={styles.messageSection}>
                  <Text style={styles.suggestionText}>
                    Suggestion: Reschedule this event for at least an hour
                    later.
                  </Text>
                </View>
              )}

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.ignoreButton}
                  onPress={handleIgnore}
                >
                  <Text style={styles.ignoreButtonText}>Ignore</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={handleApply}
                >
                  <Text style={styles.applyButtonText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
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
    backgroundColor: "transparent",
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  eventCard: {
    borderRadius: 24,
    padding: spacing.xl,
  },
  eventTitle: {
    fontSize: 32,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  eventSubtitle: {
    fontSize: 16,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  eventTime: {
    fontSize: 14,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  scoreBadge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: spacing.xl,
    backgroundColor: "transparent",
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  scoreLabel: {
    fontSize: 12,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  messageSection: {
    marginBottom: spacing.lg,
  },
  messageText: {
    fontSize: 15,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  suggestionText: {
    fontSize: 15,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  ignoreButton: {
    flex: 1,
    backgroundColor: "transparent",
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  ignoreButtonText: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.backgroundBrown,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.paperLight,
  },
});

export default EventDetailsScreen;
