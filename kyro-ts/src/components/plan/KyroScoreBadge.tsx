import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Grain } from '../layout/PaperBackground';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface KyroScoreBadgeProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export const KyroScoreBadge: React.FC<KyroScoreBadgeProps> = ({
  score,
  size = 'medium',
  style
}) => {
  const sizeStyles = {
    small: {
      container: { width: 48, height: 48 },
      score: { fontSize: 18, lineHeight: 22 },
      label: { fontSize: 8, lineHeight: 10 },
    },
    medium: {
      container: { width: 64, height: 64 },
      score: { fontSize: 24, lineHeight: 30 },
      label: { fontSize: 10, lineHeight: 12 },
    },
    large: {
      container: { width: 120, height: 120 },
      score: { fontSize: 48, lineHeight: 56 },
      label: { fontSize: 14, lineHeight: 18 },
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View style={[styles.container, currentSize.container, style]}>
      <Grain radius={100} />
      <Text style={[styles.score, currentSize.score]}>{score}</Text>
      <Text style={[styles.label, currentSize.label]}>KYRO</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 100,
    backgroundColor: colors.paperLight,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  score: {
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  label: {
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginTop: -2,
  },
});
