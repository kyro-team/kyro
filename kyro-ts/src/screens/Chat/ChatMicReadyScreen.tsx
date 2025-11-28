import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../../components/chat/GradientBackground';
import { BackButton } from '../../components/chat/BackButton';
import { MicButton } from '../../components/chat/MicButton';
import { CircularActionButton } from '../../components/chat/CircularActionButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ChatMicReadyScreenProps {
  navigation: any;
}

const ChatMicReadyScreen: React.FC<ChatMicReadyScreenProps> = ({ navigation }) => {
  const handleStartRecording = () => {
    navigation.navigate('ChatListening');
  };

  const handleTypeInstead = () => {
    navigation.navigate('InputSwitching', { mode: 'chat' });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.title}>Whenever{'\n'}you're ready!</Text>

          <View style={styles.micContainer}>
            <MicButton onPress={handleStartRecording} />
          </View>

          <View style={styles.actionsContainer}>
            <CircularActionButton icon="chatbubbles" onPress={handleTypeInstead} />
            <View style={styles.spacer} />
            <CircularActionButton icon="checkmark" onPress={() => {}} />
          </View>

          <TouchableOpacity onPress={handleTypeInstead}>
            <Text style={styles.typeLink}>Type Instead</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingBottom: 160,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
    marginTop: spacing.xxxl,
  },
  micContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  spacer: {
    width: 140,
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

export default ChatMicReadyScreen;
