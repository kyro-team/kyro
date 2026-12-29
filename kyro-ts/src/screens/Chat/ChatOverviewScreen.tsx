import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChatBubble } from '../../components/chat/ChatBubble';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, FONT_FAMILIES, UI } from '../../theme';

interface ChatOverviewScreenProps {
  navigation: any;
}

const ChatOverviewScreen: React.FC<ChatOverviewScreenProps> = ({ navigation }) => {
  const activities = [
    'You finished your demo video for CS147.',
    'You went to Big Game!',
    'You cancelled plans a bit more frequently.',
    "You rescheduled brunch with Grace to sleep in.",
    "You didn't have any rest times on Tuesdays and Thursdays.",
    'You went to karaoke with Jamie.',
  ];

  const handleLetsTalk = () => {
    navigation.navigate('ChatModeSelect');
  };

  return (
    <PaperBackground variant="reflect">
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Since we last spoke,</Text>

          <ChatBubble style={styles.bubble}>
            {activities.map((activity, index) => (
              <View key={index} style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.activityText}>{activity}</Text>
              </View>
            ))}
            <Text style={styles.subtitle}>Ready to talk about your day?</Text>
          </ChatBubble>


          <PrimaryButton
            label="Let's Talk"
            variant="secondary"
            onPress={handleLetsTalk}
            style={styles.button}
          />
        </ScrollView>
      </SafeAreaView>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  title: {
    ...UI.screenTitle,
    marginBottom: spacing.xs,
  },
  bubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  bulletItem: {
    flexDirection: 'row',
    marginVertical: 6,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginRight: spacing.sm,
    lineHeight: 24,
  },
  activityText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  button: {
    marginTop: spacing.sm,
  },
});

export default ChatOverviewScreen;
