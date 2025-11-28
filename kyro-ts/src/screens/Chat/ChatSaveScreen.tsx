import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../../components/chat/GradientBackground';
import { BackButton } from '../../components/chat/BackButton';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ChatSaveScreenProps {
  navigation: any;
}

const ChatSaveScreen: React.FC<ChatSaveScreenProps> = ({ navigation }) => {
  const handleDelete = () => {
    console.log('Delete reflection');
    navigation.navigate('ChatConfirmation', { action: 'deleted' });
  };

  const handleStore = () => {
    console.log('Store reflection');
    navigation.navigate('ChatConfirmation', { action: 'saved' });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.title}>
            Amazing! Insights{'\n'}and patterns have{'\n'}been saved.
          </Text>

          <View style={styles.buttonsContainer}>
            <PrimaryButton
              label="Delete this reflection"
              onPress={handleDelete}
              variant="secondary"
              style={styles.button}
            />
            <PrimaryButton
              label="Store this reflection"
              onPress={handleStore}
              variant="secondary"
              style={styles.button}
            />
          </View>

          <Text style={styles.privacyText}>
            Remember: Kyro NEVER shares or sells{'\n'}your data! Read more about our{'\n'}
            <Text style={styles.privacyLink}>privacy rules here</Text>.
          </Text>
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
    paddingBottom: 140,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  privacyText: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 20,
  },
  privacyLink: {
    textDecorationLine: 'underline',
  },
});

export default ChatSaveScreen;
