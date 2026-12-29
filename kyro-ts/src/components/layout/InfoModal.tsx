import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";
import { PrimaryButton } from "../chat/PrimaryButton";
import { Grain } from "./PaperBackground";

interface InfoModalProps {
  visible: boolean;
  title: string;
  paragraphs: string[];
  buttonLabel?: string;
  onClose: () => void;
  onButtonPress?: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  visible,
  title,
  paragraphs,
  buttonLabel = "OK",
  onClose,
  onButtonPress = onClose,
}) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View style={styles.overlay}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Close"
      />
      <View style={styles.card}>
        <Grain radius={24} />
        <Text style={styles.title}>{title}</Text>
        {paragraphs.map((p) => (
          <Text key={p} style={styles.body}>
            {p}
          </Text>
        ))}
        <PrimaryButton label={buttonLabel} onPress={onButtonPress} style={styles.button} />
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(39, 20, 10, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  card: { ...UI.card, padding: spacing.lg, width: "100%", maxWidth: 400 },
  title: { ...UI.sectionTitle, marginBottom: spacing.md },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  button: { marginTop: spacing.sm },
});
