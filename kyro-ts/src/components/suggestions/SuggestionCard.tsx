import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

export interface Suggestion {
  id: string;
  icon: string;
  text: string;
}

interface SuggestionCardProps {
  suggestion: Suggestion;
  onAdd: () => void;
  onDismiss: () => void;
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({
  suggestion,
  onAdd,
  onDismiss,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onDismiss} style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.text}>{suggestion.text}</Text>
      <TouchableOpacity onPress={onAdd} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.paperLight,
    opacity: 0.7,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowOpacity: 0.12,
    shadowRadius: 1,
    shadowOffset: { width: 3, height: 3 },
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 8,
  },

  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  closeButton: {
    position: "absolute",
    top: -24,
    right: -24,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.backgroundBrown,
    margin: 4,
    borderRadius: 12,
  },
  closeIcon: {
    fontSize: 18,
    fontWeight: "400",
    color: "#FFFFFF",
  },
  text: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "#308B85",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: "flex-end",
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
