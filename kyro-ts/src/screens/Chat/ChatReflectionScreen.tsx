import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackButton } from '../../components/chat/BackButton';
import { ChatBubble } from '../../components/chat/ChatBubble';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ChatReflectionScreenProps {
  navigation: any;
}

const ChatReflectionScreen: React.FC<ChatReflectionScreenProps> = ({ navigation }) => {
  const reflections = [
    '... the long hours you spent talking to your neighbors revitalized you',
    '... working on your wireframes was a bit draining',
    "...you couldn't sleep after scrolling on reels",
  ];

  const handleYes = () => {
    // Add more reflections
    console.log('Yes, add more');
  };

  const handleNo = () => {
    navigation.navigate('ChatSave');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ImageBackground
      source={require('../../../assets/reflection_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>You said...</Text>

          <View style={styles.reflectionsContainer}>
            {reflections.map((reflection, index) => (
              <ChatBubble key={index} style={styles.reflectionBubble}>
                <Text style={styles.reflectionText}>{reflection}</Text>
              </ChatBubble>
            ))}

            <ChatBubble style={styles.questionBubble}>
              <Text style={styles.questionText}>
                Anything else you want to talk about?
              </Text>
              <View style={styles.buttonsRow}>
                <PrimaryButton
                  label="Yes!"
                  onPress={handleYes}
                  variant="secondary"
                  style={styles.halfButton}
                />
                <PrimaryButton
                  label="No, that's all."
                  onPress={handleNo}
                  variant="secondary"
                  style={styles.halfButton}
                />
              </View>
            </ChatBubble>
          </View>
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
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  reflectionsContainer: {
    gap: spacing.md,
  },
  reflectionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  reflectionText: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  questionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    lineHeight: 26,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  halfButton: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
});

export default ChatReflectionScreen;
