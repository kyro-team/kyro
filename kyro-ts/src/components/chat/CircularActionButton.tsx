import React from 'react';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadows } from '../../theme';
import { AnimatedPressable } from '../animated/AnimatedPressable';

interface CircularActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  size?: number;
}

export const CircularActionButton: React.FC<CircularActionButtonProps> = ({
  icon,
  onPress,
  variant = 'secondary',
  size = 60,
}) => {
  const iconSize = size * 0.5;

  return (
    <AnimatedPressable
      onPress={onPress}
      enableHaptics
      hapticType="medium"
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        variant === 'primary' && styles.primaryButton,
      ]}
    >
      <Ionicons
        name={icon}
        size={iconSize}
        color={variant === 'primary' ? '#FFFFFF' : colors.textPrimary}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.paperLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    ...shadows.medium,
  },
  primaryButton: {
    backgroundColor: colors.textPrimary,
  },
});
