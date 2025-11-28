import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadows } from '../../theme';

interface MicButtonProps {
  onPress: () => void;
  isRecording?: boolean;
}

export const MicButton: React.FC<MicButtonProps> = ({ onPress, isRecording = false }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, isRecording && styles.recording]}
      activeOpacity={0.8}
    >
      <Ionicons
        name={isRecording ? "pause" : "mic"}
        size={64}
        color="#FFFFFF"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.paperLight,
    borderWidth: 4,
    borderColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.high,
  },
  recording: {
    backgroundColor: colors.textPrimary,
  },
});
