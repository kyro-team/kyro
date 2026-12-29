import React from 'react';
import { StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { spacing, UI } from '../../theme';
import { AnimatedPressable } from '../animated/AnimatedPressable';
import { Grain } from '../layout/PaperBackground';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * The one button style in the app.
 * On paper: teal is the main action, paper is the other.
 * On the reflection gradient (which ends in teal): paper is the main action, text is the other.
 */
export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}) => (
  <AnimatedPressable
    onPress={onPress}
    disabled={disabled}
    enableHaptics
    hapticType="light"
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ disabled }}
    style={[
      styles.button,
      variant === 'primary' && UI.buttonPrimary,
      variant === 'secondary' && UI.buttonSecondary,
      style,
      disabled && styles.disabled,
    ]}
  >
    {variant !== 'text' && <Grain radius={UI.buttonPrimary.borderRadius} />}
    <Text
      style={[
        variant === 'secondary' ? UI.buttonLabel : UI.buttonLabelPrimary,
        variant === 'text' && styles.textLabel,
      ]}
    >
      {label}
    </Text>
  </AnimatedPressable>
);

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLabel: { textDecorationLine: 'underline' },
  disabled: { opacity: 0.5 },
});
