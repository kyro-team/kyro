import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { KyroScoreBadge } from './KyroScoreBadge';
import { colors, spacing } from '../../theme';

interface EventDetailsCardProps {
  title: string;
  subtitle?: string;
  time: string;
  warningText?: string;
  suggestionText?: string;
  kyroScore: number;
  onIgnore: () => void;
  onApply: () => void;
}

export const EventDetailsCard: React.FC<EventDetailsCardProps> = ({
  title,
  subtitle,
  time,
  warningText,
  suggestionText,
  kyroScore,
  onIgnore,
  onApply,
}) => {
  return (
    <View style={styles.card}>
      {/* Event Info */}
      <View style={styles.eventInfo}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        <Text style={styles.time}>{time}</Text>
      </View>

      {/* Warning/Suggestion Text */}
      {(warningText || suggestionText) && (
        <View style={styles.messageContainer}>
          {warningText && (
            <Text style={styles.warningText}>{warningText}</Text>
          )}
          {suggestionText && (
            <Text style={styles.suggestionText}>{suggestionText}</Text>
          )}
        </View>
      )}

      {/* Kyro Score */}
      <View style={styles.scoreContainer}>
        <KyroScoreBadge score={kyroScore} size="large" />
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.ignoreButton} onPress={onIgnore}>
          <Text style={styles.ignoreButtonText}>Ignore</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={onApply}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paperLight,
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  eventInfo: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  time: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  messageContainer: {
    marginBottom: spacing.xl,
  },
  warningText: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  suggestionText: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textPrimary,
    lineHeight: 20,
  },
  scoreContainer: {
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  ignoreButton: {
    flex: 1,
    backgroundColor: colors.paperLight,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ignoreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.primaryTeal,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.paperLight,
  },
});
