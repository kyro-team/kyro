import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadows, FONT_FAMILIES } from '../../theme';

interface Suggestion {
  id: string;
  text: string;
}

interface SuggestionListProps {
  suggestions: Suggestion[];
  onAdd: (id: string) => void;
  onDismiss: (id: string) => void;
}

export const SuggestionList: React.FC<SuggestionListProps> = ({
  suggestions,
  onAdd,
  onDismiss,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>For Next Week</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Kyro's Calendar Suggestions</Text>

        {suggestions.map((suggestion) => (
          <View key={suggestion.id} style={styles.suggestionItem}>
            {/* X button */}
            <TouchableOpacity
              style={styles.dismissButton}
              onPress={() => onDismiss(suggestion.id)}
            >
              <Ionicons name="close" size={16} color={colors.paperLight} />
            </TouchableOpacity>

            {/* Suggestion text */}
            <Text style={styles.suggestionText}>{suggestion.text}</Text>

            {/* Add button */}
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => onAdd(suggestion.id)}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.paperMid,
    borderRadius: radii.xl,
    padding: spacing.lg,
    ...shadows.card,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  suggestionItem: {
    backgroundColor: colors.paperLight,
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  dismissButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  addButton: {
    backgroundColor: colors.primaryTeal,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.paperLight,
  },
});
