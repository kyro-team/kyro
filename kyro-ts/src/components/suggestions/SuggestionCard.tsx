import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, FONT_FAMILIES } from "../../theme";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { PrimaryButton } from "../chat/PrimaryButton";

export interface Suggestion {
  id: string;
  text: string;
  /** Says what the button does. Defaults to "Add". */
  actionLabel?: string;
}

interface SuggestionCardProps {
  suggestion: Suggestion;
  onAdd: () => void;
  onDismiss: () => void;
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({ suggestion, onAdd, onDismiss }) => (
  <View style={styles.card}>
    <AnimatedPressable
      onPress={onDismiss}
      hitSlop={12}
      style={styles.close}
      accessibilityRole="button"
      accessibilityLabel="Dismiss suggestion"
    >
      <Ionicons name="close" size={16} color={colors.textOnDark} />
    </AnimatedPressable>
    <Text style={styles.text}>{suggestion.text}</Text>
    <PrimaryButton label={suggestion.actionLabel ?? "Add"} onPress={onAdd} style={styles.add} />
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: colors.paperMid, borderRadius: 16, padding: spacing.md },
  close: {
    position: "absolute", top: -10, left: -10, zIndex: 1, width: 26, height: 26, borderRadius: 13,
    alignItems: "center", justifyContent: "center", backgroundColor: colors.textPrimary,
  },
  text: { fontSize: 15, lineHeight: 21, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  add: { alignSelf: "flex-end", minHeight: 40, paddingVertical: 8, marginTop: spacing.sm },
});
