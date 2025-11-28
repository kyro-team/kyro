import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackButton } from '../../components/chat/BackButton';
import { CircularActionButton } from '../../components/chat/CircularActionButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ChatListeningScreenProps {
  navigation: any;
}

const ChatListeningScreen: React.FC<ChatListeningScreenProps> = ({ navigation }) => {
  const [isPaused, setIsPaused] = useState(false);

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleDone = () => {
    navigation.navigate('ChatThinking');
  };

  const handleTypeInstead = () => {
    navigation.navigate('InputSwitching', { mode: 'chat' });
  };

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
          <Text style={styles.title}>{isPaused ? 'Paused...' : 'Listening...'}</Text>

          <View style={styles.actionsContainer}>
            <CircularActionButton icon="chatbubbles" onPress={handleTypeInstead} />
            <CircularActionButton
              icon={isPaused ? "play" : "pause"}
              onPress={handlePause}
              variant="primary"
              size={100}
            />
            <CircularActionButton icon="checkmark" onPress={handleDone} />
          </View>

          <TouchableOpacity onPress={handleTypeInstead}>
            <Text style={styles.typeLink}>Type Instead</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingBottom: 160,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
    marginTop: spacing.xxxl * 3,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  typeLink: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default ChatListeningScreen;
