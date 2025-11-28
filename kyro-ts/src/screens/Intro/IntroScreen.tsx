import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { colors, spacing, textStyles } from '../../theme';
import { IntroScreenProps } from '../../navigation/types';

/**
 * IntroScreen - Onboarding and splash screen
 * First screen users see when launching the app
 */
const IntroScreen: React.FC<IntroScreenProps> = () => {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to Kyro</Text>
          <Text style={styles.subtitle}>Your daily reflection companion</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.description}>
            This is the Intro/Onboarding screen.
          </Text>
          <Text style={styles.description}>
            Add your splash screen and onboarding flow here.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...textStyles.heading,
    color: colors.paperLight,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    ...textStyles.bodyLarge,
    color: colors.accentTeal,
    textAlign: 'center',
  },
  body: {
    alignItems: 'center',
  },
  description: {
    ...textStyles.body,
    color: colors.textOnDark,
    textAlign: 'center',
    marginBottom: spacing.sm,
    opacity: 0.8,
  },
});

export default IntroScreen;
