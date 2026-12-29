import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Grain } from '../layout/PaperBackground';
import { colors, spacing, radii, shadows, FONT_FAMILIES, UI } from '../../theme';

interface InsightCardProps {
  title: string;
  description: string;
  accentColor: string;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  title,
  description,
  accentColor,
}) => {
  return (
    <View style={styles.card}>
      <Grain radius={24} />
      {/* Colored blob on the left */}
      <View style={[styles.blob, { backgroundColor: accentColor }]} />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    ...UI.card,
    padding: spacing.lg,
    paddingLeft: 0,
    marginBottom: spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  blob: {
    width: 48,
    height: 96,
    alignSelf: 'center',
    borderTopRightRadius: 48,
    borderBottomRightRadius: 48,
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    paddingRight: spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});
