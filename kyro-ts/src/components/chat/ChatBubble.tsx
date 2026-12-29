import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Grain } from '../layout/PaperBackground';
import { colors, spacing, borderRadius, shadows, UI } from '../../theme';

interface ChatBubbleProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ children, style }) => {
  return (
    <View style={[styles.bubble, style]}>
      <Grain radius={24} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    ...UI.card,
    padding: spacing.lg,
  },
});
