import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../../components/chat/GradientBackground';
import { BackButton } from '../../components/chat/BackButton';
import { ChoiceButton } from '../../components/chat/ChoiceButton';
import { colors, spacing } from '../../theme';

interface ChatModeSelectScreenProps {
  navigation: any;
}

const ChatModeSelectScreen: React.FC<ChatModeSelectScreenProps> = ({ navigation }) => {
  const handleSpeak = () => {
    navigation.navigate('ChatMicReady');
  };

  const handleText = () => {
    navigation.navigate('ChatText');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.title}>How should we{'\n'}chat today?</Text>

          <View style={styles.choicesContainer}>
            <ChoiceButton icon="mic" label="Speak" onPress={handleSpeak} />
            <ChoiceButton icon="chatbubbles" label="Text" onPress={handleText} />
          </View>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxxl,
    justifyContent: 'flex-start',
    gap: spacing.xxxl * 2,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 50,
    textAlign: 'left',
  },
  choicesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xl,
    gap: spacing.xl,
  },
});

export default ChatModeSelectScreen;
