import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { BackButton } from '../../components/chat/BackButton';
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import { colors, UI } from "../../theme";

// SVG icon strings (filled versions to match Figma)
const speakIconSvg = `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25 32.5C28.4518 32.5 31.25 29.7018 31.25 26.25V17.5C31.25 14.0482 28.4518 11.25 25 11.25C21.5482 11.25 18.75 14.0482 18.75 17.5V26.25C18.75 29.7018 21.5482 32.5 25 32.5Z" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M36.25 26.25C36.25 32.4632 31.2132 37.5 25 37.5C18.7868 37.5 13.75 32.4632 13.75 26.25" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25 37.5V42.5" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const textIconSvg = `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M37.5 12.5H12.5C11.1193 12.5 10 13.6193 10 15V32.5C10 33.8807 11.1193 35 12.5 35H17.5L25 40L32.5 35H37.5C38.8807 35 40 33.8807 40 32.5V15C40 13.6193 38.8807 12.5 37.5 12.5Z" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.5 20H32.5" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.5 26.25H27.5" stroke="${colors.textPrimary}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

interface ChatModeSelectScreenProps {
  navigation: any;
}

const ChatModeSelectScreen: React.FC<ChatModeSelectScreenProps> = ({
  navigation,
}) => {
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
    <View style={styles.root}>
      <PaperBackground variant="reflect">
        <BackButton onPress={handleBack} />
        <SafeAreaView style={styles.safeArea} edges={['top']}>

          {/* Title */}
          <Text style={styles.title}>
            How should we{'\n'}chat today?
          </Text>

          {/* Options container */}
          <View style={styles.optionsContainer}>
              {/* Speak option */}
              <TouchableOpacity
                onPress={handleSpeak}
                style={styles.optionWrapper}
                activeOpacity={0.7}
                accessibilityRole="button"
              >
                <View style={styles.optionButton}>
                  <Grain radius={24} />
                  <SvgXml xml={speakIconSvg} width={64} height={64} />
                </View>
                <Text style={styles.optionLabel}>Speak</Text>
              </TouchableOpacity>

              {/* Text option */}
              <TouchableOpacity
                onPress={handleText}
                style={styles.optionWrapper}
                activeOpacity={0.7}
                accessibilityRole="button"
              >
                <View style={styles.optionButton}>
                  <Grain radius={24} />
                  <SvgXml xml={textIconSvg} width={64} height={64} />
                </View>
                <Text style={styles.optionLabel}>Text</Text>
              </TouchableOpacity>
            </View>
        </SafeAreaView>
      </PaperBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  paperBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
  },
  title: {
    ...UI.screenTitle,
    marginTop: 56,
    marginBottom: 40,
    paddingHorizontal: 24,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 16,
    paddingHorizontal: 24,
  },
  optionWrapper: {
    flex: 1,
    alignItems: 'center',
    gap: 16,
  },
  optionButton: {
    ...UI.card,
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
  },
  optionLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
});

export default ChatModeSelectScreen;
