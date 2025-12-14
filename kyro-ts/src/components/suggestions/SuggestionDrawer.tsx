import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ImageBackground,
} from "react-native";
import { SuggestionCard, Suggestion } from "./SuggestionCard";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

interface SuggestionDrawerProps {
  suggestions: Suggestion[];
  onAddSuggestion: (id: string) => void;
  onDismissSuggestion: (id: string) => void;
}

export const SuggestionDrawer: React.FC<SuggestionDrawerProps> = ({
  suggestions,
  onAddSuggestion,
  onDismissSuggestion,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleExpanded} style={styles.header}>
        <Text style={styles.title}>Kyro's Calendar Suggestions</Text>
        {!isExpanded && <Text style={styles.dragText}>Tap to expand</Text>}
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          {suggestions.map((suggestion) => (
            <SuggestionCard
              key={suggestion.id}
              suggestion={suggestion}
              onAdd={() => onAddSuggestion(suggestion.id)}
              onDismiss={() => onDismissSuggestion(suggestion.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    backgroundColor: "transparent", // or any bg
    maxHeight: "50%", // optional: limit max height
    padding: spacing.md,
    marginTop: spacing.sm,
  },

  header: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  dragText: {
    fontSize: 13,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
  content: {
    marginTop: spacing.sm,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: "rgba(61, 40, 23, 0.3)",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: spacing.md,
  },
});
