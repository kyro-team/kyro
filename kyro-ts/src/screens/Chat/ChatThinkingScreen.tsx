import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackButton } from '../../components/chat/BackButton';
import { LoadingBar } from '../../components/chat/LoadingBar';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

const STATUS_STEPS = [
  { text: 'Interesting...', progress: 0.33 },
  { text: 'Processing...', progress: 0.66 },
  { text: 'Thinking...', progress: 1 },
];

interface ChatThinkingScreenProps {
  navigation: any;
}

const ChatThinkingScreen: React.FC<ChatThinkingScreenProps> = ({ navigation }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_STEPS[0].text);

  useEffect(() => {
    const timers = STATUS_STEPS.map((step, index) =>
      setTimeout(() => {
        setStatusText(step.text);
        setProgress(step.progress);
      }, index * 1000)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    // Simulate processing time then navigate to reflection
    const timer = setTimeout(() => {
      navigation.navigate('ChatReflection');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ImageBackground
      source={require('../../../assets/chat_loading_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.title}>{statusText}</Text>
          <LoadingBar progress={progress} animated={true} />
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});

export default ChatThinkingScreen;
