import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../theme';

interface ChatBubbleProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ children, style }) => {
  return (
    <View style={[styles.bubble, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    backgroundColor: colors.paperLight,
    borderRadius: 28,
    padding: spacing.lg,
    ...shadows.card,
  },
});
