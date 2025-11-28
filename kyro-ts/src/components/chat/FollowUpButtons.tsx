import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadows, FONT_FAMILIES } from '../../theme';

interface FollowUpButtonsProps {
  onYes: () => void;
  onNo: () => void;
}

export const FollowUpButtons: React.FC<FollowUpButtonsProps> = ({
  onYes,
  onNo,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onYes} style={[styles.button, styles.yesButton]}>
        <Text style={styles.yesButtonText}>Yes!</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onNo} style={[styles.button, styles.noButton]}>
        <Text style={styles.noButtonText}>No, log this.</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    ...shadows.medium,
  },
  yesButton: {
    backgroundColor: colors.paperLight,
    borderColor: colors.textPrimary,
  },
  noButton: {
    backgroundColor: '#308B85',
    borderColor: colors.textPrimary,
  },
  yesButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  noButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: '#FFFFFF',
  },
});
