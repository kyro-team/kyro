import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadows } from '../../theme';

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
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        variant === 'primary' && styles.primaryButton,
      ]}
      activeOpacity={0.8}
    >
      <Ionicons
        name={icon}
        size={iconSize}
        color={variant === 'primary' ? '#FFFFFF' : colors.textPrimary}
      />
    </TouchableOpacity>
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
