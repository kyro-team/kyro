import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SuggestionCard, Suggestion } from "./SuggestionCard";
import { Grain } from "../layout/PaperBackground";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

interface SuggestionDrawerProps<S extends Suggestion> {
  suggestions: S[];
  onAdd: (suggestion: S) => void;
  onDismiss: (suggestion: S) => void;
  /** Shown after a card is dismissed, so a mis-tap can be reversed */
  onUndo?: () => void;
  startOpen?: boolean;
}

export function SuggestionDrawer<S extends Suggestion>({
  suggestions,
  onAdd,
  onDismiss,
  onUndo,
  startOpen = true,
}: SuggestionDrawerProps<S>) {
  const [open, setOpen] = useState(startOpen);

  return (
    <View style={styles.panel}>
      <Grain radius={24} />
      <Pressable
        onPress={() => setOpen(!open)}
        style={styles.header}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text style={styles.title}>Kyro's Calendar Suggestions</Text>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={20} color={colors.textPrimary} />
      </Pressable>

      {open && (
        <View style={styles.list}>
          {suggestions.map((s) => (
            <SuggestionCard key={s.id} suggestion={s} onAdd={() => onAdd(s)} onDismiss={() => onDismiss(s)} />
          ))}
          {suggestions.length === 0 && <Text style={styles.note}>You're all caught up.</Text>}
          {onUndo && (
            <Text style={styles.undo} onPress={onUndo} accessibilityRole="button">
              Undo
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { ...UI.card, padding: spacing.md },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontSize: 18, lineHeight: 24, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  list: { marginTop: spacing.md, gap: spacing.md },
  note: { fontSize: 15, lineHeight: 21, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  undo: {
    alignSelf: "center", fontSize: 15, lineHeight: 21, paddingHorizontal: spacing.md,
    fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary, textDecorationLine: "underline",
  },
});
