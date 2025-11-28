import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackButton } from '../../components/chat/BackButton';
import { ChoiceButton } from '../../components/chat/ChoiceButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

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
    <ImageBackground
      source={require('../../../assets/reflection_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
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
    fontFamily: FONT_FAMILIES.dmSansBold,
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
