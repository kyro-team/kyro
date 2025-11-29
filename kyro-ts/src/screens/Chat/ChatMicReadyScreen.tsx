import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../../components/chat/GradientBackground';
import { BackButton } from '../../components/chat/BackButton';
import { MicButton } from '../../components/chat/MicButton';
import { CircularActionButton } from '../../components/chat/CircularActionButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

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
        {/* Main content container - three-section vertical layout */}
        <View style={styles.content}>
          {/* Top spacer - pushes title down from top */}
          {/* TWEAK: Adjust flex value (line 78) to move title up (0.15) or down (0.30) */}
          <View style={styles.topSpacer} />

          {/* Title section - positioned in upper-middle area */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Whenever{'\n'}you're ready!</Text>
          </View>

          {/* Bottom section - buttons centered vertically in remaining space */}
          {/* TWEAK: Adjust flex value (line 92) to move buttons up (1.2) or down (1.5) */}
          <View style={styles.bottomSection}>
            {/* Three-button row: Text → Mic → Check */}
            {/* TWEAK: Adjust gap (line 102) to change horizontal spacing between buttons */}
            <View style={styles.buttonsRow}>
              {/* Text button (left) */}
              <CircularActionButton icon="chatbubbles" onPress={handleTypeInstead} />

              {/* Mic button (center) - larger, visual anchor */}
              <View style={styles.micWrapper}>
                <MicButton onPress={handleStartRecording} />
              </View>

              {/* Check button (right) */}
              <CircularActionButton icon="checkmark" onPress={() => {}} />
            </View>

            {/* "Type Instead" link - positioned below mic button with breathing room */}
            {/* TWEAK: Adjust marginTop (line 123) to move link closer (20) or further (32) from buttons */}
            <TouchableOpacity onPress={handleTypeInstead} style={styles.typeLinkContainer}>
              <Text style={styles.typeLink}>Type Instead</Text>
            </TouchableOpacity>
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

  // Main content container - three-section vertical layout for balanced spacing
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl, // TWEAK: Use spacing.lg for narrower margins
  },

  // Top spacer - creates breathing room from top edge
  // TWEAK: Adjust flex value to move title up (0.15 = higher) or down (0.30 = lower)
  topSpacer: {
    flex: 0.22, // Controls how much space above the title
  },

  // Title section - holds the title text
  titleSection: {
    paddingHorizontal: spacing.sm,
  },

  // Title text - heavy weight, positioned in upper-middle area
  title: {
    fontSize: 44, // TWEAK: Adjust font size (38-48 range)
    fontWeight: '900', // Heavy weight for prominence
    fontFamily: FONT_FAMILIES.dmSansBlack, // TWEAK: Use dmSansBold (700) for lighter
    color: colors.textPrimary,
    lineHeight: 50, // TWEAK: Tighter spacing (46) or looser (54)
    letterSpacing: -0.5, // Slight tightening for DM Sans Black
  },

  // Bottom section - holds buttons and "Type Instead" link, positioned at bottom
  // TWEAK: Adjust flex value to move buttons up (1.5) or down (2.0)
  bottomSection: {
    flex: 1.35, // Controls spacing above button group
    justifyContent: 'flex-end', // Pushes buttons to bottom of section
    alignItems: 'center',
    paddingBottom: 20, // TWEAK: Adjust spacing from tab bar (16-32)
  },

  // Row containing all 3 buttons - evenly spaced horizontally
  // The three buttons are: Text (left), Mic (center, larger), Check (right)
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center', // Aligns all buttons to center vertically
    justifyContent: 'center',
    gap: spacing.md, // TWEAK: Horizontal spacing between buttons (40 = closer, 56 = wider)
  },

  // Mic button wrapper - ensures mic button stays centered as visual anchor
  micWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // "Type Instead" link container - positioned below buttons with proper breathing room
  typeLinkContainer: {
    marginTop: 28, // TWEAK: Spacing from buttons (20 = closer, 36 = further)
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  // "Type Instead" link text styling
  typeLink: {
    fontSize: 16, // TWEAK: Adjust font size (14-18)
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold, // TWEAK: dmSansMedium (500) for lighter
    color: colors.textPrimary,
    textAlign: 'center',
    textDecorationLine: 'underline',
    letterSpacing: 0.2, // Slight spacing for readability
  },
});

export default ChatMicReadyScreen;

/**
 * 🎯 LAYOUT TUNING GUIDE
 *
 * Quick reference for matching Figma pixel-perfectly:
 *
 * VERTICAL POSITIONING (Three-section layout):
 *
 * 1. TITLE VERTICAL POSITION
 *    - Line 88: topSpacer flex: 0.22
 *      → Lower value = title higher (try 0.15-0.18)
 *      → Higher value = title lower (try 0.25-0.30)
 *
 * 2. BUTTONS VERTICAL POSITION (positioned at bottom)
 *    - Line 109: bottomSection flex: 1.35
 *      → Lower value = buttons higher up screen (try 1.1-1.2)
 *      → Higher value = more space above buttons (try 1.5-2.0)
 *    - Line 112: paddingBottom: 20
 *      → Higher value = further from tab bar (try 24-32)
 *      → Lower value = closer to tab bar (try 12-16)
 *
 * TYPOGRAPHY:
 *
 * 3. TITLE FONT SIZE & SPACING
 *    - Line 98: fontSize: 44
 *      → Adjust size (38-48 range)
 *    - Line 102: lineHeight: 50
 *      → Tighter spacing (46) or looser (54)
 *    - Line 103: letterSpacing: -0.5
 *      → More negative = tighter letters, 0 = normal
 *
 * 4. FONT WEIGHTS
 *    - Line 100: dmSansBlack (900 weight)
 *      → Use dmSansBold for lighter (700)
 *    - Line 141: dmSansSemiBold (600 weight)
 *      → Use dmSansMedium for lighter (500)
 *
 * HORIZONTAL SPACING:
 *
 * 5. BUTTONS HORIZONTAL GAP
 *    - Line 121: gap: 48
 *      → Closer together (try 40)
 *      → Wider apart (try 56)
 *
 * 6. SIDE MARGINS
 *    - Line 82: paddingHorizontal: spacing.xl
 *      → Narrower margins: use spacing.lg
 *      → Wider margins: use spacing.xxl
 *
 * LINK POSITIONING:
 *
 * 7. "TYPE INSTEAD" LINK SPACING
 *    - Line 132: marginTop: 28
 *      → Closer to buttons (try 20)
 *      → Further from buttons (try 36)
 *    - Line 139: fontSize: 16
 *      → Smaller (14) or larger (18)
 *
 * COMPONENT SIZES:
 * Note: MicButton and CircularActionButton handle their own sizing.
 * If button sizes or stroke widths need adjustment, modify those component
 * files directly (MicButton.tsx, CircularActionButton.tsx).
 *
 * BACKGROUND FACES:
 * Background wave shapes are controlled in GradientBackground.tsx.
 * Adjust curvature and placement there if needed.
 */
