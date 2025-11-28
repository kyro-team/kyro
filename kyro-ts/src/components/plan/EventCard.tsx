import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadows } from '../../theme';

type EventCardProps = {
  time: string;
  title: string;
  location?: string;
  kyroScore?: number;
  reflect?: boolean;
  warning?: boolean;
};

export const EventCard: React.FC<EventCardProps> = ({
  time,
  title,
  location,
  kyroScore,
  reflect = false,
  warning = false,
}) => {
  return (
    <View style={styles.card}>
      {/* Left Side: Event Details */}
      <View style={styles.leftContent}>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {location && (
          <Text style={styles.location} numberOfLines={1}>
            {location}
          </Text>
        )}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Right Side: Badge */}
      <View style={styles.rightContent}>
        {reflect ? (
          <View style={styles.reflectBadge}>
            <Ionicons name="bulb" size={16} color={colors.textPrimary} />
            <Text style={styles.reflectText}>REFLECT</Text>
          </View>
        ) : kyroScore !== undefined ? (
          <View style={styles.kyroBadge}>
            <Text style={styles.kyroNumber}>{kyroScore}</Text>
            <Text style={styles.kyroLabel}>KYRO</Text>
          </View>
        ) : null}
      </View>

      {/* Warning Badge (bottom right corner) */}
      {warning && (
        <View style={styles.warningBadge}>
          <Ionicons name="warning" size={16} color={colors.paperLight} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paperMid,
    borderRadius: radii.xxl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 100,
    position: 'relative',
    ...shadows.card,
  },
  leftContent: {
    flex: 1,
    paddingRight: spacing.md,
  },
  time: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  location: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    opacity: 0.7,
  },
  divider: {
    width: 2,
    height: '70%',
    backgroundColor: colors.textPrimary,
    marginHorizontal: spacing.md,
    opacity: 0.2,
  },
  rightContent: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
  },

  // Reflect Badge
  reflectBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reflectText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },

  // Kyro Badge
  kyroBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.paperLight,
    borderWidth: 3,
    borderColor: colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kyroNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 24,
  },
  kyroLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: 0.5,
    marginTop: -2,
  },

  // Warning Badge
  warningBadge: {
    position: 'absolute',
    bottom: -8,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#A85D42',
    borderWidth: 3,
    borderColor: colors.paperLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
});
