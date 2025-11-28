import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { KyroScoreBadge } from '../plan/KyroScoreBadge';
import { colors, spacing, radii, shadows, FONT_FAMILIES } from '../../theme';

interface ThisWeekCardProps {
  dateRange: string;
  score: number;
  scoreChange: number;
  scoreDescription: string;
  zoneTitle: string;
  zoneDescription: string;
  ctaText: string;
  onScoreInfoPress?: () => void;
}

export const ThisWeekCard: React.FC<ThisWeekCardProps> = ({
  dateRange,
  score,
  scoreChange,
  scoreDescription,
  zoneTitle,
  zoneDescription,
  ctaText,
  onScoreInfoPress,
}) => {
  return (
    <View style={styles.card}>
      {/* Header */}
      <Text style={styles.title}>This Week</Text>
      <Text style={styles.dateRange}>{dateRange}</Text>
      <Text style={styles.scrollHint}>Scroll for more information!</Text>

      {/* Current Kyro Section */}
      <View style={styles.kyroSection}>
        <Text style={styles.kyroTitle}>CURRENT KYRO</Text>

        <View style={styles.scoreRow}>
          <KyroScoreBadge score={score} size="large" />

          <View style={styles.scoreInfo}>
            <Text style={styles.scoreDescription}>{scoreDescription}</Text>

            <View style={styles.changeRow}>
              <Text style={styles.scoreChange}>
                {scoreChange > 0 ? '+' : ''}{scoreChange} from last week
              </Text>
            </View>

            <TouchableOpacity onPress={onScoreInfoPress}>
              <Text style={styles.calculatedLink}>How is this calculated?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Green Zone Section */}
      <View style={styles.greenZoneContainer}>
        {/* Organic blob shape background */}
        <View style={styles.greenBlob} />

        <View style={styles.greenZoneContent}>
          <Text style={styles.greenZoneTitle}>{zoneTitle}</Text>
          <Text style={styles.greenZoneDescription}>{zoneDescription}</Text>
          <Text style={styles.ctaText}>{ctaText}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paperMid,
    borderRadius: radii.xxl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  dateRange: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  scrollHint: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    opacity: 0.7,
    marginBottom: spacing.xl,
  },

  // Kyro Score Section
  kyroSection: {
    backgroundColor: colors.paperLight,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  kyroTitle: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    letterSpacing: 1,
    marginBottom: spacing.md,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreDescription: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  changeRow: {
    marginBottom: spacing.xs,
  },
  scoreChange: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  calculatedLink: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.primaryTeal,
    textDecorationLine: 'underline',
  },

  // Green Zone Section
  greenZoneContainer: {
    position: 'relative',
    backgroundColor: colors.paperLight,
    borderRadius: radii.xl,
    padding: spacing.lg,
    overflow: 'hidden',
    minHeight: 200,
  },
  greenBlob: {
    position: 'absolute',
    left: -40,
    top: '50%',
    width: 180,
    height: 180,
    backgroundColor: '#A8C59A',
    borderRadius: 90,
    transform: [{ translateY: -90 }],
    opacity: 0.8,
  },
  greenZoneContent: {
    position: 'relative',
    zIndex: 1,
  },
  greenZoneTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  greenZoneDescription: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});
