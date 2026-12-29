import React from 'react';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../../theme';
import { AnimatedPressable } from '../animated/AnimatedPressable';

interface BackButtonProps {
  onPress: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
  return (
    <AnimatedPressable
      onPress={onPress}
      style={styles.button}
      enableHaptics
      hapticType="light"
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Back"
    >
      <Ionicons name="arrow-back" size={32} color={colors.textPrimary} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: spacing.xl + 10,
    left: spacing.lg,
    zIndex: 10,
    padding: spacing.xs,
  },
});
