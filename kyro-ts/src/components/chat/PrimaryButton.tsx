import React from 'react';
import { Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, shadows, FONT_FAMILIES } from '../../theme';
import { AnimatedPressable } from '../animated/AnimatedPressable';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  style,
}) => {
  return (
    <AnimatedPressable
      onPress={onPress}
      enableHaptics
      hapticType="light"
      style={[
        styles.button,
        variant === 'primary' ? styles.primaryButton : styles.secondaryButton,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === 'primary' ? styles.primaryLabel : styles.secondaryLabel,
        ]}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    ...shadows.medium,
  },
  primaryButton: {
    backgroundColor: colors.textPrimary,
    borderColor: colors.textPrimary,
  },
  secondaryButton: {
    backgroundColor: '#308B85',
    borderColor: colors.textPrimary,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
  },
  primaryLabel: {
    color: '#FFFFFF',
  },
  secondaryLabel: {
    color: '#FFFFFF',
  },
});
