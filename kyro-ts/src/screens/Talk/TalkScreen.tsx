import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { colors, spacing, textStyles, borderRadius } from '../../theme';
import { TalkScreenProps } from '../../navigation/types';

/**
 * TalkScreen - Chat and reflection flow
 * Interactive conversation and journaling interface
 */
const TalkScreen: React.FC<TalkScreenProps> = () => {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Talk</Text>
          <Text style={styles.subtitle}>Chat & Reflection</Text>
        </View>

        <View style={styles.chatContainer}>
          <View style={styles.messageCard}>
            <Text style={styles.messageText}>
              This is the Talk screen for chat and reflection.
            </Text>
          </View>

          <View style={styles.messageCard}>
            <Text style={styles.messageText}>
              Add your conversation interface here.
            </Text>
          </View>

          <View style={styles.inputPlaceholder}>
            <Text style={styles.inputText}>Message input will go here...</Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  header: {
    marginBottom: spacing.lg,
    paddingTop: spacing.md,
  },
  title: {
    ...textStyles.subheading,
    color: colors.paperLight,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.accentTeal,
  },
  chatContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  messageCard: {
    backgroundColor: colors.paperLight,
    borderRadius: borderRadius.rounded,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  messageText: {
    ...textStyles.body,
    color: colors.textPrimary,
  },
  inputPlaceholder: {
    backgroundColor: colors.backgroundBrownLight,
    borderRadius: borderRadius.pill,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  inputText: {
    ...textStyles.body,
    color: colors.accentTeal,
    textAlign: 'center',
  },
});

export default TalkScreen;
