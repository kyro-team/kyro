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
      <View style={styles.segmentedButtonContainer}>
        <TouchableOpacity
          onPress={onYes}
          style={styles.yesButton}
          activeOpacity={0.7}
        >
          <Text style={styles.yesButtonText}>Yes!</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          onPress={onNo}
          style={styles.noButton}
          activeOpacity={0.7}
        >
          <Text style={styles.noButtonText}>No, that's all.</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  segmentedButtonContainer: {
    flexDirection: 'row',
    height: 56,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#F5F0E6',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  yesButton: {
    flex: 1,
    backgroundColor: '#EAE3D2',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  divider: {
    width: 1,
    backgroundColor: '#F5F0E6',
    opacity: 0.5,
  },
  noButton: {
    flex: 1.2,
    backgroundColor: '#157B7B',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  yesButtonText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: '#3B2418',
    textAlign: 'center',
    lineHeight: 18,
  },
  noButtonText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 18,
  },
});
