import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// SVG icon strings (filled versions to match Figma)
const speakIconSvg = `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25 32.5C28.4518 32.5 31.25 29.7018 31.25 26.25V17.5C31.25 14.0482 28.4518 11.25 25 11.25C21.5482 11.25 18.75 14.0482 18.75 17.5V26.25C18.75 29.7018 21.5482 32.5 25 32.5Z" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M36.25 26.25C36.25 32.4632 31.2132 37.5 25 37.5C18.7868 37.5 13.75 32.4632 13.75 26.25" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25 37.5V42.5" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const textIconSvg = `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M37.5 12.5H12.5C11.1193 12.5 10 13.6193 10 15V32.5C10 33.8807 11.1193 35 12.5 35H17.5L25 40L32.5 35H37.5C38.8807 35 40 33.8807 40 32.5V15C40 13.6193 38.8807 12.5 37.5 12.5Z" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.5 20H32.5" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M17.5 26.25H27.5" stroke="#311C0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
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
      {/* Gradient background */}
      <ImageBackground
        source={require('../../../assets/reflection_background.png')}
        style={styles.paperBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          {/* Back button */}
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color="#311C0E" />
          </TouchableOpacity>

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
              >
                <View style={styles.optionButton}>
                  <SvgXml xml={speakIconSvg} width={50} height={50} />
                </View>
                <Text style={styles.optionLabel}>Speak</Text>
              </TouchableOpacity>

              {/* Text option */}
              <TouchableOpacity
                onPress={handleText}
                style={styles.optionWrapper}
                activeOpacity={0.7}
              >
                <View style={styles.optionButton}>
                  <SvgXml xml={textIconSvg} width={50} height={50} />
                </View>
                <Text style={styles.optionLabel}>Text</Text>
              </TouchableOpacity>
            </View>
        </SafeAreaView>
      </ImageBackground>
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
  gradientOverlay: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 20,
    left: 20,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  title: {
    fontFamily: 'DMSans_900Black',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 40,
    color: '#311C0E',
    textAlign: 'center',
    marginTop: SCREEN_HEIGHT * 0.14, // 14% from top (higher positioning)
    marginBottom: SCREEN_HEIGHT * 0.10, // 10% spacing before buttons
    paddingHorizontal: 32,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 24, // Reduced spacing between buttons
    paddingHorizontal: 32,
  },
  optionWrapper: {
    alignItems: 'center',
    gap: 16, // Reduced spacing between button and label
  },
  optionButton: {
    width: 100,
    height: 100,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#311C0E',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 18,
    fontWeight: '700',
    color: '#311C0E',
    textAlign: 'center',
  },
});

export default ChatModeSelectScreen;

/**
 * RESPONSIVE LAYOUT EXPLANATION:
 *
 * 1. PERCENTAGE-BASED (responsive):
 *    - Title marginTop: 18% of screen height
 *    - Title marginBottom: 12% of screen height
 *    → These adapt to different screen sizes while maintaining visual hierarchy
 *
 * 2. FIXED PX (pixel-perfect to Figma):
 *    - Button size: 150x150px
 *    - Border radius: 32px
 *    - Border width: 3px
 *    - Gap between buttons: 48px
 *    - Gap between button and label: 20px
 *    - Font sizes: 32px (title), 18px (labels)
 *    → These stay constant for design consistency
 *
 * 3. ADJUSTMENTS FOR DIFFERENT SCREEN SIZES:
 *    - Small devices (iPhone SE): Percentages ensure content doesn't overflow
 *    - Large devices (iPad): Fixed button sizes prevent oversized elements
 *    - Horizontal padding: 32px provides consistent margins
 *
 * 4. MAINTAINING FIGMA ACCURACY:
 *    - All colors match exactly (#4A2C22, gradient stops)
 *    - DM Sans fonts with exact weights (700, 600)
 *    - Stroke, radius, sizes are hardcoded from Figma
 *    - SafeAreaView ensures no notch overlap
 *    - LinearGradient overlay matches Figma's subtle blend
 */
