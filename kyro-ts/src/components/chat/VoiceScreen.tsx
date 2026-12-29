import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { spacing, UI, FONT_FAMILIES, colors } from "../../theme";
import { BackButton } from "./BackButton";
import { FaceMood, GradientBackground } from "./GradientBackground";

interface VoiceScreenProps {
  title: string;
  message?: string;
  mood?: FaceMood;
  onBack?: () => void;
  children?: React.ReactNode;
}

/** Shared layout for the ready, listening, thinking and "anything else" steps. */
export const VoiceScreen: React.FC<VoiceScreenProps> = ({ title, message, mood, onBack, children }) => (
  <GradientBackground mood={mood}>
    {onBack && <BackButton onPress={onBack} />}
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View accessibilityLiveRegion="polite">
        <Text style={styles.title}>{title}</Text>
        {message && <Text style={styles.message}>{message}</Text>}
      </View>
      <View style={styles.bottom}>{children}</View>
    </SafeAreaView>
  </GradientBackground>
);

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  title: { ...UI.screenTitle, marginTop: 56 },
  message: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    marginTop: spacing.sm,
    maxWidth: 300,
  },
  bottom: { flex: 1, justifyContent: "flex-end" },
});
