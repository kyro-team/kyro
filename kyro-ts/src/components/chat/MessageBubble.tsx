import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows, FONT_FAMILIES } from '../../theme';

interface MessageBubbleProps {
  text: string;
  isUser?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  text,
  isUser = false
}) => {
  return (
    <View style={[
      styles.bubble,
      isUser ? styles.userBubble : styles.kyroBubble
    ]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 20,
    maxWidth: '85%',
    marginBottom: spacing.md,
  },
  kyroBubble: {
    backgroundColor: colors.paperLight,
    alignSelf: 'flex-start',
    ...shadows.card,
  },
  userBubble: {
    backgroundColor: colors.paperLight,
    alignSelf: 'flex-end',
    ...shadows.card,
  },
  text: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
  },
});
