import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface EventCardProps {
  time: string;
  title: string;
  location?: string;
  kyroScore?: number;
  reflect?: boolean;
  warning?: boolean;
  onPress?: () => void;
  onWarningPress?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  time,
  title,
  location,
  kyroScore,
  reflect,
  warning,
  onPress,
  onWarningPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress && !onWarningPress}
    >
      <View style={styles.leftSection}>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {location && <Text style={styles.location}>{location}</Text>}
      </View>

      <View style={styles.rightSection}>
        {warning && (
          <TouchableOpacity
            style={styles.warningButton}
            onPress={onWarningPress || onPress}
            activeOpacity={0.7}
          >
            <Text style={styles.warningIcon}>⚠</Text>
          </TouchableOpacity>
        )}

        {reflect && !warning && (
          <View style={styles.reflectButton}>
            <Text style={styles.reflectIcon}>💡</Text>
            <Text style={styles.reflectText}>REFLECT</Text>
          </View>
        )}

        {kyroScore && !reflect && !warning && (
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNumber}>{kyroScore}</Text>
            <Text style={styles.scoreLabel}>KYRO</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.paperMid,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  leftSection: {
    flex: 1,
    paddingRight: spacing.md,
  },
  time: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  location: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
  rightSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paperMid,
  },
  scoreNumber: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  scoreLabel: {
    fontSize: 8,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  reflectButton: {
    backgroundColor: colors.paperMid,
    borderWidth: 2,
    borderColor: colors.textPrimary,
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reflectIcon: {
    fontSize: 14,
  },
  reflectText: {
    fontSize: 10,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  warningButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#C17A6F',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  warningIcon: {
    fontSize: 24,
    color: colors.paperLight,
  },
});