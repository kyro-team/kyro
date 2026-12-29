import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { Grain } from "../layout/PaperBackground";

interface VoiceControlsProps {
  micIcon: keyof typeof Ionicons.glyphMap;
  micLabel: string;
  onMic: () => void;
  onType: () => void;
  onDone?: () => void;
  disabled?: boolean;
}

interface RoundButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  size: number;
  onPress: () => void;
  disabled?: boolean;
  underline?: boolean;
}

const RoundButton: React.FC<RoundButtonProps> = ({ icon, label, size, onPress, disabled, underline }) => (
  <AnimatedPressable
    onPress={onPress}
    disabled={disabled}
    hapticType="medium"
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ disabled }}
    style={[styles.item, disabled && styles.disabled]}
  >
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Grain radius={size / 2} />
      <Ionicons name={icon} size={size * 0.46} color={colors.textPrimary} />
    </View>
    <Text style={[styles.label, underline && styles.underline]}>{label}</Text>
  </AnimatedPressable>
);

/** Same three labelled controls on every voice screen, always in the same place. */
export const VoiceControls: React.FC<VoiceControlsProps> = ({
  micIcon,
  micLabel,
  onMic,
  onType,
  onDone,
  disabled = false,
}) => (
  <View style={styles.row}>
    <RoundButton icon="chatbubble-ellipses" label="Type instead" size={62} onPress={onType} disabled={disabled} underline />
    <RoundButton icon={micIcon} label={micLabel} size={96} onPress={onMic} disabled={disabled} />
    <RoundButton
      icon="checkmark"
      label="Done"
      size={62}
      onPress={onDone ?? (() => {})}
      disabled={disabled || !onDone}
    />
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  item: { width: 104, alignItems: "center", gap: spacing.sm },
  circle: { ...UI.card, alignItems: "center", justifyContent: "center" },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textOnDark,
    textAlign: "center",
  },
  underline: { textDecorationLine: "underline" },
  disabled: { opacity: 0.45 },
});
