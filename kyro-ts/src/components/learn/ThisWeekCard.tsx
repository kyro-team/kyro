import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { KyroScoreBadge } from '../plan/KyroScoreBadge';
import { Grain } from '../layout/PaperBackground';
import { colors, spacing, radii, shadows, FONT_FAMILIES, UI } from '../../theme';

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
      <Grain radius={24} />
      {/* Header */}
      <Text style={styles.title}>Last Week</Text>
      <Text style={styles.dateRange}>{dateRange}</Text>

      {/* Current Kyro Section */}
      <View style={styles.kyroSection}>
        <Text style={styles.kyroTitle}>AVERAGE KYRO</Text>

        <View style={styles.scoreRow}>
          <KyroScoreBadge score={score} size="large" />

          <View style={styles.scoreInfo}>
            <Text style={styles.scoreChange}>
              {scoreChange > 0 ? '+' : ''}{scoreChange} from the week before
            </Text>
            <Text style={styles.calculatedLink} accessibilityRole="button" onPress={onScoreInfoPress}>
              What does this score mean?
            </Text>
          </View>
        </View>
        <Text style={styles.scoreDescription}>{scoreDescription}</Text>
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
    ...UI.card,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    ...UI.sectionTitle,
    marginBottom: spacing.md,
  },
  dateRange: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },

  // Kyro Score Section
  kyroSection: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.paperMid,
    borderRadius: 12,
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
    alignItems: 'center',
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
    marginTop: spacing.md,
  },
  scoreChange: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  calculatedLink: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
    textDecorationLine: 'underline',
  },

  // Green Zone Section
  greenZoneContainer: {
    position: 'relative',
    padding: spacing.lg,
    overflow: 'hidden',
    backgroundColor: colors.paperMid,
    borderRadius: 12,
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
