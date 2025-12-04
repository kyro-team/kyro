import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChatBubble } from '../../components/chat/ChatBubble';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ChatOverviewScreenProps {
  navigation: any;
}

const ChatOverviewScreen: React.FC<ChatOverviewScreenProps> = ({ navigation }) => {
  const activities = [
    'You finished your demo video for CS147.',
    'You went to Big Game!',
    'You cancelled plans a bit more frequently.',
    "You rescheduled brunch with Grace to sleep in.",
    "You didn't have any rest times on Tuesday and Thursdays.",
    'You went to karaoke with Jamie.',
  ];

  const handleLetsTalk = () => {
    navigation.navigate('ChatModeSelect');
  };

  return (
    <ImageBackground
      source={require('../../../assets/reflection_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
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
          </ChatBubble>

          <Text style={styles.subtitle}>
            Are you ready to talk about{'\n'}your day?
          </Text>

          <PrimaryButton
            label="Let's Talk"
            onPress={handleLetsTalk}
            style={styles.button}
          />
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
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
    paddingTop: spacing.xl,
    paddingBottom: 140,
    gap: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
    marginBottom: spacing.md,
  },
  bubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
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
    fontSize: 20,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 28,
  },
  button: {
    alignSelf: 'center',
    minWidth: 200,
  },
});

export default ChatOverviewScreen;
